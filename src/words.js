/* words.js — the reading plan: 42 CVC words, one letter = one sound, in five village places. */
export const PLACES = [
  { id: 'farm', name: 'Farm', show: 'hen', words: ['hen', 'cat', 'dog', 'pig', 'rat', 'yam', 'hat', 'mud', 'tub'] },
  { id: 'home', name: 'Home', show: 'pot', words: ['pan', 'pot', 'cup', 'bed', 'mop', 'bin', 'tin', 'jug', 'fan', 'rug'] },
  { id: 'forest', name: 'Forest', show: 'bug', words: ['bug', 'web', 'bat', 'net', 'rod', 'log', 'cub'] },
  { id: 'school', name: 'School', show: 'bag', words: ['bag', 'pen', 'map', 'ten', 'pin', 'kid', 'cap', 'pad'] },
  { id: 'road', name: 'Road', show: 'bus', words: ['bus', 'van', 'jet', 'mum', 'dad', 'sun', 'hut', 'car'] },
];
export const ALL_WORDS = PLACES.flatMap(p => p.words);
export const LETTERS = [...'abcdefghijklmnopqrstuvwxyz'];
/* 'car' was chosen by the teacher: its ending is not a plain r sound, so it is allowed by name */
if (new Set(ALL_WORDS).size !== ALL_WORDS.length || ALL_WORDS.some(w => w !== 'car' && !/^[bcdfghjklmnprstvwyz][aeiou][bcdfgklmnpstvz]$/.test(w))) throw new Error('not a simple CVC word');
