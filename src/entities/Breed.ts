import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm'
import { Pet } from './Pet'

@Entity('breeds')
export class Breed {
  @PrimaryColumn()
  id: number

  @Column()
  name: string

  @Column()
  description: string

  @OneToMany(() => Pet, (pet) => pet.breed)
  pets: Pet[]

  constructor() {
    if (!this.id) {
      this.id = Math.floor((Math.random() * Date.now()) / 100000)
    }
  }
}
