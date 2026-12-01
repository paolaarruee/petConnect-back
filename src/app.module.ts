
import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { OrganizationsModule } from './organizations/organizations.module';
import { AuthModule } from './auth/auth.module';
import { AnimalsModule } from './animals/animals.module';

@Module({
  imports: [
    DatabaseModule,
    OrganizationsModule,
    AuthModule,
    AnimalsModule,
  ],
})
export class AppModule { }
