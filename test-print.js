'use strict'

const assert = require('assert')
const print = require('./print')

function output (operation, data) {
  const log = console.log
  let text = ''
  try {
    console.log = line => { text += line + '\n' }
    print[operation]('hello', data)
  } finally {
    console.log = log
  }
  return text
}

const results = [
  { partOfSpeech: 'noun', definition: 'a greeting' },
  { partOfSpeech: 'verb', definition: 'to greet' }
]

;['get', 'definitions', 'random'].forEach(operation => {
  const text = output(operation, { results })
  assert(text.includes('a greeting\n\n\t2. '))
  assert(text.endsWith('to greet\n'))
})

assert(output('pronunciation', { pronunciation: { all: 'hello' } }).endsWith('hello\n'))
