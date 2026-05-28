export const GROUP_BORDER_COLORS = {
  A: '#02E677',
  B: '#FF1844',
  C: '#FD9207',
  D: '#3A55FB',
  E: '#6200E9',
  F: '#C6FF02',
  G: '#F06292',
  H: '#63FFDA',
  I: '#AB49BA',
  J: '#2F7484',
  K: '#FC4003',
  L: '#49B5E9',
};

export function groupBorderColor(letter) {
  return GROUP_BORDER_COLORS[letter] || '#02E677';
}
