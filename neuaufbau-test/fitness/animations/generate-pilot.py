import math, subprocess, io
import cairosvg
from PIL import Image
# Orthographic projection of a seated athlete; feet stay planted during switches.
W,H=800,600
def frame(t):
 s=math.cos(2*math.pi*t/8); s=math.tanh(2*s)/math.tanh(2)
 def p(x,y,z): return (400+1.9*(x+.30*y),405+1.9*(.48*y-z))
 parts=['<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs><linearGradient id="shirt" x2="1" y2=".3"><stop stop-color="#b9e5fa"/><stop offset=".55" stop-color="#79bee9"/><stop offset="1" stop-color="#438fc5"/></linearGradient><linearGradient id="skin"><stop stop-color="#e8b99a"/><stop offset="1" stop-color="#bd8467"/></linearGradient></defs><rect width="800" height="600" fill="#fff"/><ellipse cx="400" cy="459" rx="240" ry="34" fill="#e9eef2"/>']
 def line(a,b,w,c):
  a,b=p(*a),p(*b);parts.append(f'<path d="M{a[0]} {a[1]} L{b[0]} {b[1]}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>')
 def ell(a,rx,ry,c):
  x,y=p(*a);parts.append(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}"/>')
 def poly(points,c): parts.append('<polygon points="'+' '.join(f'{x},{y}' for x,y in map(lambda a:p(*a),points))+'" fill="'+c+'"/>')
 # fixed feet, knees sweep sideways with elevated midpoint
 for side in [-1,1]:
  hip=(side*20,0,13); foot=(side*66,76,5); knee=(side*38+53*s,39,12+45*math.sqrt(max(0,1-s*s)))
  line(hip,knee,48,'#4d96c9');line(hip,knee,40,'url(#shirt)');ell(knee,19,19,'url(#skin)');line(knee,foot,29,'url(#skin)');line((knee[0]*.35+foot[0]*.65,knee[1]*.35+foot[1]*.65,knee[2]*.35+foot[2]*.65),foot,30,'#8dc9ec');ell(foot,26,13,'#233c50');ell((foot[0],foot[1]+4,2),25,5,'#a5b8c5')
 # torso and arms
 for side in [-1,1]:
  shoulder=(side*33,0,102); elbow=(side*48,-10,62); hand=(side*64,-22,4)
  line(shoulder,elbow,28,'url(#skin)');line(elbow,hand,23,'url(#skin)');ell(hand,13,8,'url(#skin)')
 poly([(-25,0,13),(-30,0,68),(-39,0,103),(-17,0,112),(17,0,112),(39,0,103),(30,0,68),(25,0,13)],'url(#shirt)')
 for side in [-1,1]:line((side*25,0,102),(side*39,-2,86),35,'url(#shirt)')
 line((0,0,105),(0,0,123),25,'url(#skin)');ell((0,0,140),32,40,'url(#skin)');ell((0,-1,155),33,25,'#4b4039');ell((-13,0,140),3,3,'#35424a');ell((13,0,140),3,3,'#35424a');line((-5,0,128),(5,0,128),2,'#94644f')
 parts.append('</svg>');return cairosvg.svg2png(bytestring=''.join(parts).encode())
if __name__=='__main__':
 import pathlib
 out=pathlib.Path(__file__).with_name('FIT-015.mp4'); proc=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-vcodec','png','-r','24','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
 for i in range(192):proc.stdin.write(frame(i/24))
 proc.stdin.close();assert proc.wait()==0
