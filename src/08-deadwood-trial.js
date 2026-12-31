function deadwoodTrialStart() {
  const game = NA.connected(31);
  game.skipIntro();
  // This grove has a level clearing to the right of the tree at column 158.
  const tree = game.trees.find(tree => tree.column === 158);
  game.arrive((tree.column - 0.5) * Y, tree.row);
  return game;
}
