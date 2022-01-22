import {Entity, Column, PrimaryColumn} from 'typeorm';

@Entity('breeds')
export class Breed {

  @PrimaryColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  constructor() {
    if(!this.id) {
      this.id = Math.floor((Math.random() * Date.now()) / 100000)
    }
  }
}

