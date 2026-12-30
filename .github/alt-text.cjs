const fs = require('node:fs')
const labels = [
  'Shritej Dhere — Software Developer in Pune, India. Java, Spring Boot, Python and React',
  'BankReconcile — Java 21, Spring Boot, PostgreSQL and Docker',
  'NeuroTrade AI — Python, FastAPI, React and PostgreSQL',
  'Food Ordering App — React, JavaScript and Tailwind CSS'
]
const markdown = fs.readFileSync('README.md', 'utf8')
fs.writeFileSync('README.md', markdown.replace(/!\[readme-aura-component-(\d+)\]/g,
  (match, i) => labels[i] ? '![' + labels[i] + ']' : match))
