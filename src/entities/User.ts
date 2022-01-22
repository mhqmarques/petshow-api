import {Entity, Column, PrimaryColumn} from 'typeorm';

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

  constructor() {
    if(!this.id){
      this.id = Math.floor((Math.random() * Date.now()) / 100000)
    }
  }

}