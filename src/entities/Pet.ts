import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm'
import { Breed } from './Breed'
import { User } from './User'

@Entity('pets')
export class Pet {
  @PrimaryColumn()
  id: number

  @Column()
  name: string

  @Column()
  genre: string

  @Column()
  description: string

  @Column()
  user_id: number

  @ManyToOne(() => User, (user) => user.pets)
  @JoinColumn({ name: 'user_id' })
  user: User

  @Column()
  breed_id: number

  @ManyToOne(() => Breed, (breed) => breed.pets)
  @JoinColumn({ name: 'breed_id' })
  breed: Breed

  constructor() {
    if (!this.id) {
      this.id = Math.floor((Math.random() * Date.now()) / 100000)
    }
  }
}
