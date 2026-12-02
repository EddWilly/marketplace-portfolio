import { Injectable, Post } from "@nestjs/common"
import { Store } from "./stores.entity"
import { Repository } from "typeorm"
import { InjectRepository } from "@nestjs/typeorm"
import type { CreateStoreInterface } from "./interfaces/create-store.interface"


@Injectable()
export class StoresService {
    
    constructor(
        @InjectRepository(Store)
        private readonly storeRepository: Repository<Store>
    ) {}

    // @Post()
    // async create(createStoreInterface: CreateStoreInterface): Promise<Store> {

    // }
}