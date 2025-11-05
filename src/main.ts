import * as B from "./board"
import * as O from "./objective"
import * as D from "./deck"
import * as E from "./display"
import * as P from "./player"


/* Here include what should be included */

/* pseudo code :

   board      = initializeBoard()
   objectives = initializeObjectives()
   objScore   = objectives.reduce((aTempScore, anObjective) => {
   return aTempScore + objectiveScore(anObjective);
      })
      deck       = initializeDeck()
      finalBoard = deck.reduce((aBoard, aCard) => {
      aPlace = findPosition(aBoard, aCard, objectives);
      aNewBoard = placeCard(aBoard, aCard, aPlace);
      return aNewBoard;
      })
      finalScore = objectives.reduce((aTempScore, anObjective) => {
      return aTempScore + computeObjectiveBoardScore(anObjective, finalBoard);
      })
      hasWon     = (finalScore >= objScore)

*/
function main() {
    
    let board : B.Board = B.initializeBoard();
	let player_hand:P.hand = P.initialize_hand();
    let objectives : O.Objective[] = O.initializeObjectives();
    //O.displayObjectives(objectives,"-------------\nIn-game objectives\n-------------\n","-------------\n");
    let objectiveScore : number = O.ObjTotalScore(objectives);
    board.deck = D.generate_deck(board.deck ,15);
	
    for (let i = 0; i < 1; ++i){
	console.log("fuck you");
	const best_move:P.move=P.optimal_move(board,player_hand,objectives);
	console.log("fuck you",best_move);
	//console.log(board.board);
	B.add_tile(board, best_move.tile_id,best_move.coord);
	player_hand=P.change_hand(player_hand,player_hand.hand.indexOf(best_move.tile_id),i);
    }
    E.display_board(board);
    let final_score : number = objectives.reduce((acc, objective) => {
	return acc + O.boardObjScore(board, objective);
    },0);
//    console.log(B.is_road_connected(board,'1,0','1,-1') )   ;
    
	console.log("player got ",final_score,"points");
	if(final_score >= objectiveScore){
		console.log("player won the game ! ");
	}
	else
		console.log("player lost the game !");
}

main();
