export function route(questions, answers) {
  return questions.filter(({id}) => {
    if (id === 8) return [1,3].includes(answers[7]);
    if (id === 21) return answers[20] !== 5;
    if (id === 34) return typeof answers[33] === 'number';
    return true;
  });
}
export const number = id => String(id).padStart(2,'0');
