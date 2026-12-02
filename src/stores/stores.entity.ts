import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../users/user.entity";

@Entity('stores')
export class Store {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' ,nullable: false})
    owner_id: string;

    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Index()
    @Column({ type: 'varchar', length: 100, unique: true })
    slug: string;

    @ManyToOne(() => User, (user) => user.stores, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'owner_id' })
    owner: User;

    @Index()
    @Column({ type: 'varchar', length: 100, nullable: false })
    stripe_account_id: string;

    @Column({ default: false })
    isVerified: boolean

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
  
    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}