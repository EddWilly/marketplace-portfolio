import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { CreateStoreDto } from "./dtos/CreateStoreDto";
import { StoresService } from "./stores.service";
import { CreateStoreInterface } from "./interfaces/create-store.interface";


@Controller('stores')
export class StoresController {
    constructor(private readonly storesService: StoresService) {}

    // @Post()
    // @HttpCode(HttpStatus.CREATED)
    // create(@Body() createStoreDto: CreateStoreDto) {
    //     const createStoreData: CreateStoreInterface = {
    //         name: createStoreDto.name
    //     }

    //     return this.storesService.create(createStoreData)
    // }
    
}