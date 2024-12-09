import { ApiProperty } from "@nestjs/swagger";

export class AssociationInput {

    @ApiProperty({
        description: 'The list of idUsers',
        example: "[1, 3, 5]",
        type: Number,
    })
    public idUsers: number[];

    @ApiProperty({
        description: 'The name of the association',
        example: "A3",
        type: String,
    })
    public name: string;
}