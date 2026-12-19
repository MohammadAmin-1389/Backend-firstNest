import { IsInt , IsNotEmpty , IsNumber ,  IsString ,  Min} from "class-validator"


export class CreateUserDto {
    @IsInt()
    id : number ;
@IsString()
@IsNotEmpty()
name : string

@IsInt()
@Min(0)
age  : number

@IsNumber()
phone : number


@IsString()
addres : string




}