import sys
import json

def solve():
  input_data = json.loads(sys.argv[1])
  n = input_data['n']
  m = input_data['m']
  w = input_data['w']
  f = input_data['f']
  
  print(json.dumps({
      "status": "success",
      "data": {
          "n": n,
          "m": m,
          "w": w,
          "f": f
      }
  }))

if __name__ == "__main__":
    solve()