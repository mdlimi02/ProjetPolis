import * as B from "./dist/board.js"
import { Coord2D } from "./dist/tile.js";
function is_available_coord(board:B.Board,coord:Coord2D):boolean{
	const x_0=coord.x;
	const y_0=coord.y;
	for(let i=-2;i<3;i++){
		for(let j=-2;j<3;j++){
		let x=x_0-i;
		let y=y_0-j;
		if(Math.abs(i)+Math.abs(j)<=3){
			const new_coord=B.coordToString(coord);
			if( new_coord in board.board){
				return true;
			}
		}
		}
	}
	return false;
}

describe('General graph test suite',() =>{
    test('empty board',() => {
		const board:B.Board={board:{},size:0,deck:D.generate_deck(D.deck_empty(),5)};
		expect(board.size).toBe(0);
		const coord1:T.Coord2D={x:0,y:0};
        const coord2:T.Coord2D={x:1,y:0};
		B.add_tile(board,1,coord1);
		expect(board.size).toBe(1);
		B.add_tile(board,2,coord2);
		expect(board.size).toBe(2);
    });
});

