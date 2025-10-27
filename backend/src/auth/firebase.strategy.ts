import { Strategy } from 'passport-google-id-token';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class FirebaseStrategy extends PassportStrategy(Strategy, 'firebase') {
  private readonly logger = new Logger(FirebaseStrategy.name);

  constructor(private authService: AuthService) {
    super({
      // Configuração necessária para validação de tokens Firebase
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any, done: Function) {
    try {
      const decodedToken = await this.authService.validateFirebaseToken(accessToken);
      const user = await this.authService.findOrCreateFirebaseUser(decodedToken);
      return done(null, user);
    } catch (error) {
      this.logger.error('Erro na validação do token Firebase', error?.stack);
      return done(error, false);
    }
  }
}