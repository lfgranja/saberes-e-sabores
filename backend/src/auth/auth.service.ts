import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as admin from 'firebase-admin';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersRepository.findOne({ where: { email } });
    if (user && await bcrypt.compare(pass, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(userData: any) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
    
    const user = new User();
    user.firstName = userData.firstName;
    user.lastName = userData.lastName;
    user.email = userData.email;
    user.password = hashedPassword;
    user.role = userData.role || 'student';
    
    return this.usersRepository.save(user);
  }

  async validateFirebaseToken(token: string) {
    try {
      const decodedToken = await admin.auth().verifyIdToken(token);
      return decodedToken;
    } catch (error) {
      throw new Error('Invalid Firebase token');
    }
  }

  async findOrCreateFirebaseUser(decodedToken: any) {
    let user = await this.usersRepository.findOne({ 
      where: { firebaseUid: decodedToken.uid } 
    });

    if (!user) {
      user = new User();
      user.firstName = decodedToken.name?.split(' ')[0] || '';
      user.lastName = decodedToken.name?.split(' ').slice(1).join(' ') || '';
      user.email = decodedToken.email;
      user.firebaseUid = decodedToken.uid;
      user.role = 'student'; // Por padrão, alunos usam login social
      user.password = null; // Não tem senha para login social
      user = await this.usersRepository.save(user);
    }

    return user;
  }
}