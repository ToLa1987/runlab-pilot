'use strict';
(()=>{const root=document.getElementById('academy-list'),search=document.getElementById('academy-search'),category=document.getElementById('academy-category');
function node(tag,text){const e=document.createElement(tag);e.textContent=text;return e;}
function render(){root.replaceChildren();const list=Academy.filter(category.value,search.value);if(!list.length)root.append(node('p','Keine passenden Lernkarten.'));for(const l of list){const d=node('details','');d.className='card';d.append(node('summary',l.title));for(const [title,content] of [['Wissen',l.wissen],['Erkennen & Verstehen',l.verstehen],['Handeln',l.handeln]]){d.append(node('h4',title),node('p',content));}root.append(d);}}
search.addEventListener('input',render);category.addEventListener('change',render);render();})();
