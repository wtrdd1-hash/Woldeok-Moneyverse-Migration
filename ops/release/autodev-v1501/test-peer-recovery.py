import ast, pathlib, types, tempfile, unittest
from pathlib import Path
ROOT=Path(__file__).parent
node=next(x for x in ast.parse((ROOT/'review.candidate.py').read_text()).body if isinstance(x,ast.FunctionDef) and x.name=='peer_review_tick')
code=compile(ast.Module(body=[node],type_ignores=[]),'candidate','exec')
class Tests(unittest.TestCase):
 def run_case(self, *, provider='codex', deadline=0, recovery=False, resume=True, safe=True, memory=3000000, released=True, prior=None, retry=0, stop_after_recovery=False, cached=True):
  calls=[]; state=prior or {'state':'HOLD','reason':'CODEX_PROVIDER_EVENT_ERROR','packet':'bad','at':999}; p=Path('/synthetic'); clock=1000
  class FakePath:
   def __init__(self,x):pass
   def read_text(self):return f'MemAvailable: {memory} kB'
  def get(k,d):
   if k.name=='provider-readiness-v0906.json':return {'providers':{provider:{'ready':True,'at':clock}}}
   if k.name==provider+'-state.json':return state
   if k.name=='codex-recovery-v1753.json':return {'failure_epoch':999,'status':'SYNTHETIC_SUCCESS'} if cached else {}
   if k.name=='bad.retry.json':return {'next_at':retry}
   return d
  def recover(R):calls.append(('recovery',)); return recovery
  def snap():return ([('a',{'x':1}),('b',{'x':2})] if released else [],0,0,{'current':True} if released else None)
  def task(w,ph,k,b,peer):calls.append(('task',w,k));return 'SAVED'
  def flag():return resume and not (stop_after_recovery and ('recovery',) in calls)
  ns=dict(PEER_RESUME=types.SimpleNamespace(is_file=flag),P=p,get=get,time=types.SimpleNamespace(time=lambda:clock),blocked=lambda w:deadline,pathlib=types.SimpleNamespace(Path=FakePath),runpy=types.SimpleNamespace(run_path=lambda x:{'tick':recover}),released_snapshot=snap,checkpoint_plan=lambda r:([],[('bad','a',{'x':1},{'peer':1},'why')]),receipt=lambda *args:False,write=lambda *args:None,folder=lambda *args:p,dispatch_prompt=lambda *args:'synthetic',X={'final_external_input_safe':lambda text:safe},canon=lambda x:str(x),task=task)
  exec(code,ns);ns['peer_review_tick'](provider);return calls
 def test_deadline(self):self.assertEqual(self.run_case(deadline=1001),[])
 def test_no_resume(self):self.assertEqual(self.run_case(resume=False),[])
 def test_low_memory(self):self.assertEqual(self.run_case(memory=1000000),[])
 def test_recovery_failed(self):self.assertEqual(self.run_case(recovery=True),[('recovery',)])
 def test_recovery_success_alternate(self):self.assertEqual(self.run_case(),[('recovery',),('task','codex','a')])
 def test_fresh_recovery_defers(self):self.assertEqual(self.run_case(cached=False),[('recovery',)])
 def test_gemini_unchanged(self):self.assertEqual(self.run_case(provider='gemini'),[('task','gemini','bad')])
 def test_no_release(self):self.assertEqual(self.run_case(released=False),[('recovery',)])
 def test_safety(self):self.assertEqual(self.run_case(safe=False),[('recovery',)])
 def test_resume_revoked(self):self.assertEqual(self.run_case(stop_after_recovery=True),[('recovery',)])
 def test_healthy_state(self):self.assertEqual(self.run_case(prior={'state':'RECEIPT_SAVED'}),[('task','codex','bad')])
if __name__=='__main__':unittest.main(verbosity=2)
