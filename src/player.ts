import * as D from "./deck"
import * as B from "./board"
import * as O from "./objective"
import * as T from "./tile"

type hand={
	hand:number[]
}

type move={
	score:number,
	tile_id:number,
	coord:T.Coord2D
}
type tmp={
	move:move,
	tmp:number
}
function initialize_hand():hand{
	const player_hand:hand={hand:[0,1,2]};
	return player_hand;
}

function change_hand(player_hand:hand,position:number,tile_id:number):hand {
	const new_hand:hand=player_hand;
	new_hand.hand[position]=tile_id;
	return new_hand;
}

function score_calcul(board:B.Board,objective:O.Objective[],tile_id:number,coord:T.Coord2D):number {
	const new_board:B.Board = B.board_copy(board);
	B.add_tile(new_board,tile_id,coord);
	const score:number=objective.reduce((acc,elt)=>acc+O.boardObjScore(new_board,elt),0);
	console.log("yes",score);
	return score;
}

function hand_max_score_id(board:B.Board,player_hand:hand,objective:O.Objective[],coord:T.Coord2D):move{
	const move_base :tmp={move:{score:0,tile_id:0,coord:coord},tmp:-1};
	const total_score:tmp=player_hand.hand.reduce((acc,elt)=>{let score:number=0;
							score=score_calcul(board,objective,elt,coord);
							acc.tmp+=1;
							if (acc.move.score<score){acc.move.score=score; acc.move.tile_id=acc.tmp} return acc; },move_base);
	console.log("tell me the truth",total_score)
	return total_score.move;
		
}

function optimal_move(board:B.Board,hand_player:hand,objective:O.Objective[]):move{
	const move_base:move={score:0,tile_id:-2,coord:T.to2Dcoord(0,0)};
	const best_move:move=Object.keys(board.empty).reduce((acc,elt)=>{let score:move=hand_max_score_id(board,hand_player,objective,B.StringToCoord(elt));
									if(score.score>acc.score){acc.score=score.score; acc.coord=score.coord; acc.tile_id=score.tile_id;} return acc;},move_base);
	//console.log(best_move);
	return best_move;


}

export {hand,
	move,
	score_calcul,
	optimal_move,
	hand_max_score_id,
	change_hand,
	initialize_hand
	};