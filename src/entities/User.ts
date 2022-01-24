import {Entity, Column, PrimaryColumn, OneToMany} from 'typeorm';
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

  constructor() {
    if(!this.id){
      this.id = Math.floor((Math.random() * Date.now()) / 100000)
    }
  }

}