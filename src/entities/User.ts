import {Entity, Column, PrimaryColumn, OneToMany, BeforeInsert, BeforeUpdate} from 'typeorm';
import bcrypt from 'bcryptjs';
import { Pet } from './Pet';

@Entity('users')
export class User {

  @PrimaryColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string

  @OneToMany(() => Pet, pet => pet.user)
  pets: Pet[];

  @BeforeInsert()
  @BeforeUpdate()
  hashPassword() {
    this.password = bcrypt.hashSync(this.password, 8)
  }

  constructor() {
    if(!this.id){
      this.id = Math.floor((Math.random() * Date.now()) / 100000)
    }
  }

}