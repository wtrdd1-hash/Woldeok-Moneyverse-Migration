"""Read-only point-in-time candidate integrity helper. Not release authority."""
import os, stat, hashlib

MAX_CANDIDATE_FILE=512*1024*1024
MAX_CANDIDATE_TOTAL=1024*1024*1024
HASH_CHUNK=1024*1024
def candidate_identity(x):
 return (x.st_dev,x.st_ino,x.st_size,x.st_mtime_ns,x.st_ctime_ns)

def candidate_digest_size(path,expected,budget):
 fd=None
 try:
  fd=os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
  before=os.fstat(fd); limit=min(MAX_CANDIDATE_FILE,budget)
  if not stat.S_ISREG(before.st_mode) or before.st_size>limit:return None
  h=hashlib.sha256(); total=0
  while True:
   chunk=os.read(fd,min(HASH_CHUNK,limit-total+1))
   if not chunk:break
   total+=len(chunk)
   if total>before.st_size or total>limit:return None
   h.update(chunk)
  after=os.fstat(fd); current=path.lstat()
  if total==before.st_size and candidate_identity(before)==candidate_identity(after)==candidate_identity(current) and h.hexdigest()==expected:return (total,candidate_identity(current))
  return None
 except (OSError,ValueError,TypeError):return None
 finally:
  if fd is not None:
   try:os.close(fd)
   except OSError:return None

def candidate_files_match(directory,names,digests):
 if not isinstance(digests,dict) or set(digests)!=set(names):return False
 remaining=MAX_CANDIDATE_TOTAL; verified={}
 for n in names:
  result=candidate_digest_size(directory/n,digests[n],remaining)
  if result is None:return False
  size,identity=result;remaining-=size;verified[n]=identity
 # Observed snapshot only: a later consumer must reverify its own exact inputs.
 try:return all(candidate_identity((directory/n).lstat())==verified[n] for n in names)
 except OSError:return False

