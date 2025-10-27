import { DataSource } from 'typeorm';
import { User } from '../entities/user.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'saberes_e_sabores',
  synchronize: true, // Em produção, deve ser false e usar migrations
  logging: false,
  entities: [User], // Adicione outras entidades conforme elas forem criadas
  migrations: [],
  subscribers: [],
});