const questions = [
  "Tell me about yourself.",
  "Why are you interested in this role?",
  "What are your strongest technical skills?",
  "Tell me about a project you worked on during your studies.",
  "How do you approach solving a difficult problem?",
  "What would you do if you did not know the answer to a technical question?",
  "How do you manage deadlines and teamwork?",
  "Where do you see yourself growing in the next few years?"
];
let current = 0, answers = [];
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
  const target=document.getElementById(id); if(target) target.classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}
document.getElementById('candidate-form').addEventListener('submit',e=>{
  e.preventDefault(); current=0; answers=[];
  document.getElementById('q-number').textContent=current+1;
  document.getElementById('question').textContent=questions[current];
  document.getElementById('answer').value='';
  showPage('interview');
});
document.getElementById('submit-answer').addEventListener('click',()=>{
  answers.push(document.getElementById('answer').value.trim());
  if(current<questions.length-1){
    current++;document.getElementById('q-number').textContent=current+1;
    document.getElementById('question').textContent=questions[current];
    document.getElementById('answer').value='';
  }else{
    const name=document.getElementById('candidate').value.trim()||'Candidate';
    document.getElementById('result-name').textContent=name;
    const answered=answers.filter(a=>a.length>0).length;
    document.getElementById('score').textContent=Math.round(answered/questions.length*100);
    showPage('results');
  }
});
function exitInterview(){if(confirm('Exit this practice session?')) showPage('setup')}
function restart(){document.getElementById('candidate-form').reset();showPage('setup')}
