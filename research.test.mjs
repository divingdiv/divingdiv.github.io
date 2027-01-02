import test from 'node:test';
import assert from 'node:assert/strict';
import { research } from './research.mjs';

const paper = {
  id:'test', type:'paper', title:'Testing <models>', authors:['Divyansh Goyal', 'A. Smith'],
  date:'2025-08-23', url:'https://example.org/paper', pdf:'https://example.org/paper.pdf'
};
const render = entries => research({policy:[], entries}, []);

test('one paper creates a checkpoint, a paper listing, and a citation', () => {
  const {overview, index, archive} = render([paper]);
  assert.equal(overview.match(/href="#entry-test"/g).length,2);
  assert.match(index,/href="#publications"/);
  assert.match(archive,/Testing &lt;models&gt;/);
  assert.match(archive,/href="https:\/\/example.org\/paper.pdf"/);
  assert.match(archive,/@article{test2025/);
  assert.match(archive,/author = {Divyansh Goyal and A. Smith}/);
  assert.doesNotMatch(archive,/undefined/);
});

test('chronological updates and older checkpoints use durable links', () => {
  const entries = Array.from({length:7}, (_,i)=>({
    ...paper, id:'paper-'+i, date:'2025-0'+(i+1)
  }));
  const {overview,archive} = render(entries);
  assert(overview.indexOf('#entry-paper-6') < overview.indexOf('#entry-paper-3'));
  assert(overview.indexOf('#entry-paper-0') > overview.indexOf('Earlier checkpoints'));
  assert.equal(archive.match(/class="record"/g).length,7);
});

test('reject broken metadata before replacing the site', () => {
  assert.throws(()=>render([paper, paper]), /repeated/);
  assert.throws(()=>render([{...paper,date:'2026-02-30'}]), /date/);
  assert.throws(()=>render([{...paper,authors:[]}]), /authors/);
  assert.throws(()=>render([{...paper,url:'javascript:void(0)'}]), /URL/);
});

test('the sandbagging poster has separate links for the official listing and the site poster', () => {
  const data = render([{ ...paper, id:'sandbagging', type:'poster', poster:'sandbagging',
    listing:'Official listing', report:'https://example.org/report.pdf' }]);
  assert.match(data.archive,/href="https:\/\/example.org\/paper">Official listing/);
  assert.match(data.archive,/href="posters\/sandbagging.pdf">Poster PDF/);
  assert.match(data.archive,/href="https:\/\/example.org\/report.pdf">Report PDF/);
  assert.doesNotMatch(data.archive,/BibTeX/);
});
