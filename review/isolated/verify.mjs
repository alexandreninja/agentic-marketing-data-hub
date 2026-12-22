import {makeServer} from './scripts/server.mjs'
import {createExplorer,dateRange} from './developer/analytics.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const page=readFileSync('dist/developer/index.html','utf8')
const view=createExplorer(JSON.parse(page.match(/<script id="synthetic-data" type="application\/json">([\s\S]*?)<\/script>/)[1]))
const server=makeServer()
await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
const root='http://127.0.0.1:'+server.address().port
const change=process.argv[2]==='adapted'
try{
for(const suffix of ['','?lang=en']) assert.equal((await fetch(root+'/developer/'+suffix).then(r=>r.text()))===page,true)
for(const [scope,want] of [[dateRange,change?[750,702,48]:[748,701,47]],[{start:'2026-01-03',end:'2026-01-03',platform:'Meta Ads'},change?[10,5,5]:[8,4,4]],[{...dateRange,platform:'Google Ads'},[589,457,132]],[{...dateRange,platform:'Empty'},[null,null,null]]]){
const t=view.view(scope).total
const resp=await fetch(root+'/api/v1/indicators?'+new URLSearchParams(scope))
const data=await resp.json()
assert.equal(resp.status,200)
assert.deepEqual(t,data.data.total)
const sql=JSON.parse(execFileSync('python',['scripts/replay_sql.py',scope.start,scope.end,...(scope.platform?[scope.platform]:[])]))
for(const key in sql)assert.equal(t[key],sql[key],key)
const got=[t.leads,t.leadsLinked,t.leadsAdditional]
assert.deepEqual(got,want)
console.log(JSON.stringify({scope,want,got,sql}))
}
}finally{server.close()}
