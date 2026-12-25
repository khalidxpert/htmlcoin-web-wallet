import{DatabaseSync as Go}from"node:sqlite";function bt(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var Je=t=>t?`"${t}" `:"";function Ne(t,e=""){if(typeof t!="number")throw new TypeError(Je(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(Je(e)+"expected integer >= 0, got "+t);return t}function yt(t,e=""){if(typeof t!="boolean")throw new TypeError(Je(e)+"expected boolean, got type="+typeof t);return t}function Ue(t,e,a=""){if(bt(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Ne(e,"length");let n=bt(t),r=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,o=Je(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function An(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function wt(t,e){Ue(t,void 0,"output");let a=e.outputLen;if(!(t.length>=a))throw new RangeError('"output" expected length >= '+a)}function Nn(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function kt(t,e,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,p)=>n&&p!==void 0||!o(f)||c(f)!==r||l.call(f)!=="Uint8Array"||i.call(f,"length")||i.call(f,"buffer")||i.call(f,"byteOffset")||i.call(f,"byteLength")||f.length>e?t(f,p):a(f,f.length),t))}function ar(t,e,a){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=r=>e(r),a&&Object.assign(t,a),Object.freeze(t)}function vt(t,e){return ar((n,r)=>{let c=t(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},t,e)}var xt=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var rr=t=>t/2**32|0,or=t=>t>>>0;function Tt(t,e,a,n){let r=rr(a),c=or(a);t.setUint32(e,n?c:r,n),t.setUint32(e+4,n?r:c,n)}var Qe=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,a,n,r){Ne(e,"blockLen"),Ne(a,"outputLen"),Ne(n,"padOffset"),yt(r,"isLE"),this.blockLen=e,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Nn(this.buffer)}update(e){An(this),Ue(e);let{view:a,buffer:n,blockLen:r}=this,c=e.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&e.byteLength-i>=r){n.set(c===r?e:e.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Nn(e);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?e:e.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){An(this),wt(e,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),Tt(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let f=0,p=0;f<l;f++,p+=4){let s=d[f];c?(e[p]=s,e[p+1]=s>>>8,e[p+2]=s>>>16,e[p+3]=s>>>24):(e[p]=s>>>24,e[p+1]=s>>>16,e[p+2]=s>>>8,e[p+3]=s)}}digest(){let{buffer:e,outputLen:a}=this;this.digestInto(e);let n=e.slice(0,a);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return e.destroyed=c,e.finished=r,e.length=n,e.pos=o,o&&e.buffer.set(a),e}clone(){return this._cloneInto()}};function Bn(t,e,a){let n=0;for(let r=2,c=0;c<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=e(r)%1*4294967296|0;t[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return t}var Hn=Bn(new Uint32Array(8),Math.sqrt,-1516613119);var Ct=Bn(new Int32Array(64),Math.cbrt,-366505483),We=new Int32Array(new ArrayBuffer(64)),In=!1;function ir(t,e,a){t[e]=a>>>24,t[e+1]=a>>>16,t[e+2]=a>>>8,t[e+3]=a}var sr=new Int32Array(8);function Et(t,e){let a=t[0],n=t[1],r=t[2],c=t[3],o=t[4],i=t[5],l=t[6],d=t[7],f=0,p=0;for(let s=0;s<64;s+=2){let u=s&15,b=e[u];if(s>=16){let T=e[u+1&15],A=e[u+14&15];b=(b+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[u+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[u]=b}f=((d+Ct[s]|0)+b|0)+(l^o&(i^l))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+f|0,c=r,r=n,n=a,a=f+p|0;let k=s+1&15,v=e[k];if(s>=16){let T=e[k+1&15],A=e[k+14&15];v=(v+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[k+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[k]=v}f=((d+Ct[s+1]|0)+v|0)+(l^o&(i^l))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+f|0,c=r,r=n,n=a,a=f+p|0}t[0]=a+t[0]|0,t[1]=n+t[1]|0,t[2]=r+t[2]|0,t[3]=c+t[3]|0,t[4]=o+t[4]|0,t[5]=i+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function cr(t,e,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,e-i)),d=0;for(;d+4<=l;d+=4){let u=i+d;r[d>>>2]=t[u]<<24|t[u+1]<<16|t[u+2]<<8|t[u+3]}for(let u=d>>>2;u<16;u++)r[u]=0;let f=0,p=24;for(;d<l;d++,p-=8)f|=t[i+d]<<p;e>=i&&l<64&&(r[d>>>2]=f|128<<p);let s=e-i<56;if(s&&(r[15]=e*8),Et(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)ir(o,i,c[i>>>2]);return o}function lr(t,e,a,n){let r=!In,c=r?We:new Int32Array(16),o=r?sr:new Int32Array(8);r&&(In=!0);try{return cr(t,e,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(In=!1)}}function dr(t,e){let a=t.outputLen;return kt(t,119,(n,r)=>lr(n,r,e,a))}var Ln=class extends Qe{S;constructor(e,a){super(64,e,8,!1);let n=new Int32Array(8);n.set(a),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,a){for(let n=0;n<16;n++,a+=4)We[n]=e.getInt32(a,!1);Et(this.S,We)}roundClean(){for(let e=0;e<16;e++)We[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},Mn=class extends Ln{constructor(){super(32,Hn)}};var Ot=dr(vt(()=>new Mn,xt(1)),Hn);function At(t){for(let e=0;e<t.length;e++){let a=t.charCodeAt(e);if(a>=55296&&a<=56319){if(e+1>=t.length)return!1;let n=t.charCodeAt(++e);if(n<56320||n>57343)return!1}else if(a>=56320&&a<=57343)return!1}return!0}function ur(t){if(typeof t!="string")throw new TypeError("invalid mnemonic type: "+typeof t);if(!At(t))throw new TypeError("expected well-formed Unicode string");return t.normalize("NFKD")}function fr(t){let e=ur(t),a=e.split(" ");if(![12,15,18,21,24].includes(a.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:a}}function pr(t){if(Ue(t),![16,20,24,28,32].includes(t.length))throw new RangeError("invalid entropy length")}var hr=t=>{let e=8-t.length/4;return Ot(t)[0]>>e<<e};function mr(t){if(!Array.isArray(t)||t.length!==2048||typeof t[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");t.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!At(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function gr(t,e){mr(e);let a=t.length/3*4,n=new Uint8Array(a+1),r=0,c=0,o=0;for(let l of t){let d=e.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(r=r<<11|d,c+=11;c>=8;)c-=8,n[o++]=r>>>c&255;r&=(1<<c)-1}c>0&&(n[o]=r<<8-c);let i=n.subarray(0,a);if(n[a]!==hr(i))throw new Error("Invalid checksum");return Uint8Array.from(i)}function br(t,e){let{words:a}=fr(t),n=gr(a,e);return pr(n),n}function Nt(t,e){try{br(t,e)}catch{return!1}return!0}var Bt=Object.freeze(`abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`));var yr=t=>Object.freeze(t());function wr(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function Pe(t){if(!wr(t))throw new TypeError("Uint8Array expected")}function Lt(t){if(typeof t!="function")throw new TypeError("function expected");return!0}function Mt(t,e){if(typeof e!="string")throw new TypeError(`${t}: string expected`);return!0}function kr(t,e="number"){if(typeof t!="number")throw new TypeError(`${e}: expected number, got ${typeof t}`);if(!Number.isSafeInteger(t))throw new RangeError(`${e}: expected safe integer, got ${t}`)}function vr(...t){let e=c=>c,a=(c,o)=>i=>c(o(i)),n=t.map(c=>c.encode).reduceRight(a,e),r=t.map(c=>c.decode).reduce(a,e);return{encode:n,decode:r}}function xr(...t){return vr(...t)}var Ht=(()=>{try{let t=new TextDecoder;return t.decode(Uint8Array.of(65,48,43,127))==="A0+"?t:void 0}catch{return}})(),Sn=8192;function Tr(t){let e=t.length;if(Ht!==void 0&&e>=12)return Ht.decode(t);if(e<=Sn)return String.fromCharCode.apply(null,t);let a="";for(let n=0;n<e;n+=Sn)a+=String.fromCharCode.apply(null,t.subarray(n,n+Sn));return a}function Cr(t,e){let a=t.length;if(a>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(a),r=new Int8Array(128).fill(-1);for(let c=0;c<a;c++){let o=t.charCodeAt(c);if(t.codePointAt(c)!==o||o>127)throw new Error("alphabet: single-char ASCII letters only");n[c]=o,r[o]=c}if(e!==void 0)for(let c of Object.keys(e)){let o=c.charCodeAt(0),i=r[e[c].charCodeAt(0)];if(c.length!==1||o>127||i===void 0||i===-1)throw new Error(`alphabet: invalid alias ${c}`);r[o]=i}return{encode:c=>{let o=new Uint8Array(c.length);for(let i=0;i<c.length;i++){let l=c[i],d=n[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);o[i]=d}return Tr(o)},decode:c=>{Mt("decode",c);let o=c.length,i=new Uint8Array(o);for(let l=0;l<o;l++){let d=c.charCodeAt(l),f=d<128?r[d]:-1;if(f===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${t}`);i[l]=f}return i}}}function Er(t,e){if(kr(t),t<=0)throw new RangeError(`checksum length must be positive: ${t}`);Lt(e);let a=e;return{encode(n){Pe(n);let r=a(n).slice(0,t),c=new Uint8Array(n.length+t);return c.set(n),c.set(r,n.length),c},decode(n){Pe(n);let r=n.slice(0,-t),c=n.slice(-t),o=a(r).slice(0,t);for(let i=0;i<t;i++)if(o[i]!==c[i])throw new Error("Invalid checksum");return r}}}var Or=656356768;var It=65536,Ar=2048,Nr=4096,Br=(t,e)=>({encode:a=>{Pe(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=It)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=Math.ceil(n/2),o=new Uint16Array(c),i=n&1;i&&(o[0]=a[0]);for(let b=i,k=i;b<n;b+=2,k++)o[k]=a[b]<<8|a[b+1];let l=[],d=0;for(;d<c;){let b=0;for(let k=d;k<c;k++){let v=b*65536+o[k],T=Math.floor(v/e);b=v-T*e,o[k]=T,T===0&&k===d&&d++}l.push(b)}let f=l.length-1,p=f*5;for(let b=l[f];p++,!(b<t);b=Math.floor(b/t));let s=new Uint8Array(r+p),u=s.length-1;for(let b=0;b<f;b++){let k=l[b];for(let v=0;v<5;v++)s[u--]=k%t,k=Math.floor(k/t)}for(let b=l[f];u>=r;b=Math.floor(b/t))s[u--]=b%t;return s},decode:a=>{Pe(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=It)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=new Uint16Array(Math.ceil(n*6/16)+1),o=0,i=0,l=n%5||5;for(;i<n;){let s=0,u=1;for(let k=i+l;i<k;i++){let v=a[i];if(v>=t)throw new Error(`invalid integer: ${v}`);s=s*t+v,u*=t}l=5;let b=s;for(let k=0;k<o;k++){let v=c[k]*u+b;b=Math.floor(v/65536),c[k]=v-b*65536}for(;b>0;b=Math.floor(b/65536))c[o++]=b%65536}let d=o===0?1:o*2-(c[o-1]<256?1:0),f=new Uint8Array(r+d),p=f.length-1;for(let s=0;s<o;s++){let u=c[s];f[p--]=u&255,p>=r&&(f[p--]=u>>8)}return f}}),Hr=(t,e)=>{let a=Cr(e);return{encode(n){if(Pe(n),n.length>Ar)throw new Error("invalid length");return a.encode(t.encode(n))},decode(n){if(Mt("baseN.decode",n),n.length>Nr)throw new Error("invalid length");return t.decode(a.decode(n))}}},Ir=Br(58,Or);var Lr=t=>Hr(Ir,t),Mr=yr(()=>Lr("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var St=t=>{Lt(t);let e=t;return xr(Er(4,a=>e(e(a))),Mr)};var Sr=t=>t/2**32|0,Rr=t=>t>>>0;function Rt(t,e,a,n){let r=Sr(a),c=Rr(a);t.setUint32(e,n?c:r,n),t.setUint32(e+4,n?r:c,n)}function en(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var Fe=t=>t?`"${t}" `:"";function $(t,e=""){if(typeof t!="number")throw new TypeError(Fe(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(Fe(e)+"expected integer >= 0, got "+t);return t}function nn(t,e="outputLen"){if($(t,e),t>=2**29)throw new RangeError(Fe(e)+"expected fewer than 2^29 bytes");return t}function jt(t,e=""){if(typeof t!="boolean")throw new TypeError(Fe(e)+"expected boolean, got type="+typeof t);return t}function ae(t,e,a=""){if(en(t)&&(e===void 0||t.length===e))return t;e!==void 0&&$(e,"length");let n=en(t),r=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,o=Fe(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function tn(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if($(t.outputLen),$(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function ke(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function an(t,e){ae(t,void 0,"output");let a=e.outputLen;if(!(t.length>=a))throw new RangeError('"output" expected length >= '+a)}function Ve(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Rn(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var _t=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",zr=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function rn(t){if(ae(t),_t)return t.toHex();let e=[],a="";for(let n of t)e.push(zr[n]),e.length===4096&&(a+=e.join(""),e.length=0);return a+e.join("")}function zt(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function zn(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(_t)try{return Uint8Array.fromHex(t)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}let e=t.length,a=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(a);for(let r=0,c=0;r<a;r++,c+=2){let o=zt(t.charCodeAt(c)),i=zt(t.charCodeAt(c+1));if(o===void 0||i===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[r]=o*16+i}return n}function Dt(...t){let e=0;for(let n=0;n<t.length;n++){let r=t[n];ae(r),e+=r.length}let a=new Uint8Array(e);for(let n=0,r=0;n<t.length;n++){let c=t[n];a.set(c,r),r+=c.length}return a}function qt(t,e){try{return nn(t.outputLen),t.update(e).digest()}catch(a){throw t.destroy(),a}}function Ut(t){let e;try{return e=new Uint8Array(nn(t.outputLen)),t.digestInto(e),e}catch(a){throw e&&Ve(e),t.destroy(),a}}function on(t,e,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,p)=>n&&p!==void 0||!o(f)||c(f)!==r||l.call(f)!=="Uint8Array"||i.call(f,"length")||i.call(f,"buffer")||i.call(f,"byteOffset")||i.call(f,"byteLength")||f.length>e?t(f,p):a(f,f.length),t))}function jr(t,e,a){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=r=>e(r),a&&Object.assign(t,a),Object.freeze(t)}function sn(t,e){return jr((n,r)=>{let c=t(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},t,e)}function Pt(t=32){$(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var Ft=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var Be=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,a,n,r){$(e,"blockLen"),$(a,"outputLen"),$(n,"padOffset"),jt(r,"isLE"),this.blockLen=e,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Rn(this.buffer)}update(e){ke(this),ae(e);let{view:a,buffer:n,blockLen:r}=this,c=e.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&e.byteLength-i>=r){n.set(c===r?e:e.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Rn(e);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?e:e.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){ke(this),an(e,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),Rt(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let f=0,p=0;f<l;f++,p+=4){let s=d[f];c?(e[p]=s,e[p+1]=s>>>8,e[p+2]=s>>>16,e[p+3]=s>>>24):(e[p]=s>>>24,e[p+1]=s>>>16,e[p+2]=s>>>8,e[p+3]=s)}}digest(){let{buffer:e,outputLen:a}=this;this.digestInto(e);let n=e.slice(0,a);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return e.destroyed=c,e.finished=r,e.length=n,e.pos=o,o&&e.buffer.set(a),e}clone(){return this._cloneInto()}};function jn(t,e,a){let n=0;for(let r=2,c=0;c<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=e(r)%1*4294967296|0;t[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return t}var _n=jn(new Uint32Array(8),Math.sqrt,-1516613119);var Vt=jn(new Int32Array(64),Math.cbrt,-366505483),cn=new Int32Array(new ArrayBuffer(64)),Dn=!1;function _r(t,e,a){t[e]=a>>>24,t[e+1]=a>>>16,t[e+2]=a>>>8,t[e+3]=a}var Dr=new Int32Array(8);function Kt(t,e){let a=t[0],n=t[1],r=t[2],c=t[3],o=t[4],i=t[5],l=t[6],d=t[7],f=0,p=0;for(let s=0;s<64;s+=2){let u=s&15,b=e[u];if(s>=16){let T=e[u+1&15],A=e[u+14&15];b=(b+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[u+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[u]=b}f=((d+Vt[s]|0)+b|0)+(l^o&(i^l))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+f|0,c=r,r=n,n=a,a=f+p|0;let k=s+1&15,v=e[k];if(s>=16){let T=e[k+1&15],A=e[k+14&15];v=(v+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[k+9&15]+((A>>>17|A<<15)^(A>>>19|A<<13)^A>>>10)|0)|0,e[k]=v}f=((d+Vt[s+1]|0)+v|0)+(l^o&(i^l))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+f|0,c=r,r=n,n=a,a=f+p|0}t[0]=a+t[0]|0,t[1]=n+t[1]|0,t[2]=r+t[2]|0,t[3]=c+t[3]|0,t[4]=o+t[4]|0,t[5]=i+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function qr(t,e,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,e-i)),d=0;for(;d+4<=l;d+=4){let u=i+d;r[d>>>2]=t[u]<<24|t[u+1]<<16|t[u+2]<<8|t[u+3]}for(let u=d>>>2;u<16;u++)r[u]=0;let f=0,p=24;for(;d<l;d++,p-=8)f|=t[i+d]<<p;e>=i&&l<64&&(r[d>>>2]=f|128<<p);let s=e-i<56;if(s&&(r[15]=e*8),Kt(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)_r(o,i,c[i>>>2]);return o}function Ur(t,e,a,n){let r=!Dn,c=r?cn:new Int32Array(16),o=r?Dr:new Int32Array(8);r&&(Dn=!0);try{return qr(t,e,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(Dn=!1)}}function Pr(t,e){let a=t.outputLen;return on(t,119,(n,r)=>Ur(n,r,e,a))}var qn=class extends Be{S;constructor(e,a){super(64,e,8,!1);let n=new Int32Array(8);n.set(a),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,a){for(let n=0;n<16;n++,a+=4)cn[n]=e.getInt32(a,!1);Kt(this.S,cn)}roundClean(){for(let e=0;e<16;e++)cn[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},Un=class extends qn{constructor(){super(32,_n)}};var Ke=Pr(sn(()=>new Un,Ft(1)),_n);function dn(t,e,a=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)a(t[n],`${e}[${n}]`);return t}var P=(t,e,a)=>ae(t,e,a),me=$;function $t(t,e=""){if(typeof t!="string"){let a=e&&`"${e}" `;throw new TypeError(a+"expected string, got type="+typeof t)}return t}function pe(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var Yt=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function D(t,e){let a=t;if(Yt(a,e))return t[e];if(e in a){for(let n=Object.getPrototypeOf(a);n!==null;n=Object.getPrototypeOf(n))if(Yt(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function ve(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var Pn=rn,ce=(...t)=>Dt(...t),un=t=>zn(t),He=en,fn=t=>Pt(t),ln=BigInt(0),Gt=BigInt(1),Fr=t=>t?`"${t}" `:"";function Z(t,e=""){if(typeof t!="boolean")throw new TypeError(Fr(e)+"expected boolean, got type="+typeof t);return t}function pn(t){if(typeof t=="bigint"){if(!he(t))throw new RangeError("positive bigint expected, got "+t)}else me(t);return t}function Ye(t,e=""){if(typeof t!="number"){let a=e&&`"${e}" `;throw new TypeError(a+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let a=e&&`"${e}" `;throw new RangeError(a+"expected safe integer, got "+t)}}function Ge(t){let e=pn(t).toString(16);return e.length&1?"0"+e:e}function Zt(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?ln:BigInt("0x"+t)}function re(t){return Zt(rn(t))}function Fn(t){return Zt(rn(Vr(ae(t)).reverse()))}function hn(t,e){if($(e),e===0)throw new Error("zero output length is invalid");t=pn(t);let a=e*2,n=t.toString(16);if(n.length>a)throw new RangeError("number is too large");return zn(n.padStart(a,"0"))}function Vn(t,e){return hn(t,e).reverse()}function Vr(t){return Uint8Array.from(P(t))}function he(t){return typeof t=="bigint"&&ln<=t}function Kn(t,e,a){return he(t)&&he(e)&&he(a)&&e<=t&&t<a}function Yn(t,e,a,n){if(!Kn(e,a,n))throw new RangeError("expected valid "+t+": "+a+" <= n < "+n+", got "+e)}function Ie(t){if(t<ln)throw new Error("expected non-negative bigint, got "+t);return t===ln?0:t.toString(2).length}var $e=t=>(me(t,"n"),(Gt<<BigInt(t))-Gt);function Xt(t,e,a){if($(t,"hashLen"),$(e,"qByteLen"),typeof a!="function")throw new TypeError("hmacFn must be a function");let n=v=>new Uint8Array(v),r=Uint8Array.of(),c=Uint8Array.of(0),o=Uint8Array.of(1),i=1e3,l=n(t),d=n(t),f=0,p=()=>{l.fill(1),d.fill(0),f=0},s=(...v)=>a(d,ce(l,...v)),u=(v=r)=>{d=s(c,v),l=s(),v.length!==0&&(d=s(o,v),l=s())},b=()=>{if(f++>=i)throw new Error("drbg: tried max amount of iterations");let v=0,T=[];for(;v<e;){l=s();let A=l.slice();T.push(A),v+=l.length}return ce(...T)};return(v,T)=>{p(),u(v);let A;for(;(A=T(b()))===void 0;)u();return p(),A}}function ee(t,e={},a={},n="object"){pe(t,n),pe(e,"fields"),pe(a,"optFields");function r(o,i,l){let d=n==="object"?`param "${String(o)}"`:`"${n}.${String(o)}"`,f;if(!l&&i==="function")f=t[o];else try{f=D(t,o)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&f===void 0)return;let p=typeof f;if(p!==i||f===null)throw new TypeError(`${d} is invalid: expected ${i}, got ${p}`)}let c=(o,i)=>Object.entries(o).forEach(([l,d])=>r(l,d,i));c(e,!1),c(a,!0)}var F=BigInt(0),R=BigInt(1),ge=BigInt(2),ea=BigInt(3),Gn=BigInt(4),na=BigInt(5),Kr=BigInt(7),ta=BigInt(8),Yr=BigInt(9),Gr=BigInt(15),aa=BigInt(16),$r=BigInt("0x10000000000000000");function X(t,e){if(e<=F)throw new Error("mod: expected positive modulus, got "+e);let a=t%e;return a>=F?a:e+a}function ra(t,e,a){if(a<=R)throw new Error("pow: expected modulus > 1, got "+a);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<F)throw new Error("invalid exponent, negatives unsupported");if(e===F)return R;if(e===R)return t;let n=t%a;if(n<F&&(n+=a),e<$r){let i=R;for(;e>F;)e&R&&(i=i*n%a),n=n*n%a,e>>=R;return i}let r=[];for(;e>F;)r.push(Number(e&Gr)),e>>=Gn;let c=new Array(16);c[0]=R,c[1]=n;for(let i=2;i<16;i++)c[i]=c[i-1]*n%a;let o=c[r[r.length-1]];for(let i=r.length-2;i>=0;i--){o=o*o%a,o=o*o%a,o=o*o%a,o=o*o%a;let l=r[i];l!==0&&(o=o*c[l]%a)}return o}function J(t,e,a){if(a<=R)throw new Error("pow2: expected modulus > 1, got "+a);if(e<F)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >F;)n*=n,n%=a;return n}function Jt(t,e){if(t===F)throw new Error("invert: expected non-zero number");if(e<=R)throw new Error("invert: expected modulus > 1, got "+e);let a=X(t,e),n=e,r=F,c=R;for(;a!==F;){let i=n/a,l=n-a*i,d=r-c*i;n=a,a=l,r=c,c=d}if(n!==R)throw new Error("invert: does not exist");return X(r,e)}function oa(t,e){if(e<=R)throw new Error("invertCt: expected prime modulus > 1, got "+e);let a=X(t,e);if(a===F)throw new Error("invertCt: expected non-zero number");let n=ra(a,e-ge,e);if(X(a*n,e)!==R)throw new Error("invertCt: does not exist");return n}function $n(t,e,a){let n=t;if(!n.eql(n.sqr(e),a))throw new Error("Cannot find square root")}function Zn(t,e){if((t&R)===F)throw new Error(e+": expected odd modulus, got "+t)}function ia(t,e){let a=t,n=(a.ORDER+R)/Gn,r=a.pow(e,n);return $n(a,r,e),r}function Zr(t,e){let a=t,n=(a.ORDER-na)/ta,r=a.mul(e,ge),c=a.pow(r,n),o=a.mul(e,c),i=a.mul(a.mul(o,ge),c),l=a.mul(o,a.sub(i,a.ONE));return $n(a,l,e),l}function Xr(t){let e=Me(t),a=sa(t),n=a(e,e.neg(e.ONE)),r=a(e,n),c=a(e,e.neg(n)),o=(t+Kr)/aa;return((i,l)=>{let d=i,f=d.pow(l,o),p=d.mul(f,n),s=d.mul(f,r),u=d.mul(f,c),b=d.eql(d.sqr(p),l),k=d.eql(d.sqr(s),l);f=d.cmov(f,p,b),p=d.cmov(u,s,k);let v=d.eql(d.sqr(p),l),T=d.cmov(f,p,v);return $n(d,T,l),T})}function sa(t){if(t<ea)throw new Error("sqrt is not defined for small field");Zn(t,"tonelliShanks");let e=t-R,a=0;for(;e%ge===F;)e/=ge,a++;let n=ge,r=Me(t);for(;Qt(r,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(a===1)return ia;let c=r.pow(n,e),o=(e+R)/ge;return function(l,d){let f=l;if(f.is0(d))return d;if(Qt(f,d)!==1)throw new Error("Cannot find square root");let p=a,s=f.mul(f.ONE,c),u=f.pow(d,e),b=f.pow(d,o);for(;!f.eql(u,f.ONE);){if(f.is0(u))throw new Error("Cannot find square root: probably non-prime P");let k=1,v=f.sqr(u);for(;!f.eql(v,f.ONE);)if(k++,v=f.sqr(v),k===p)throw new Error("Cannot find square root");let T=R<<BigInt(p-k-1),A=f.pow(s,T);p=k,s=f.sqr(A),u=f.mul(u,s),b=f.mul(b,A)}return b}}function Jr(t){return Zn(t,"Fp.sqrt"),t%Gn===ea?ia:t%ta===na?Zr:t%aa===Yr?Xr(t):sa(t)}var Qr=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Le(t){if(pe(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);Ye(t.BYTES,"BYTES"),Ye(t.BITS,"BITS");for(let e of Qr)ve(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=R)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function Xn(t,e,a=!1){Le(t),dn(e,"nums"),Z(a,"passZero");let n=t,r=new Array(e.length).fill(a?n.ZERO:void 0),c=e.reduce((i,l,d)=>n.is0(l)?i:(r[d]=i,n.mul(i,l)),n.ONE),o=n.inv(c);return e.reduceRight((i,l,d)=>n.is0(l)?i:(r[d]=n.mul(i,r[d]),n.mul(i,l)),o),r}function Qt(t,e){Le(t);let a=t;Zn(a.ORDER,"FpLegendre");let n=(a.ORDER-R)/ge,r=a.pow(e,n),c=a.eql(r,a.ONE),o=a.eql(r,a.ZERO),i=a.eql(r,a.neg(a.ONE));if(!c&&!o&&!i)throw new Error("invalid Legendre symbol result");return c?1:o?0:-1}function Wr(t,e){if(e!==void 0&&me(e),t<=F)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let a=Ie(t);if(e!==void 0&&e<a)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${a})`);let n=e!==void 0?e:a,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var Wt=new WeakMap,mn=class{ORDER;BITS;BYTES;isLE;ZERO=F;ONE=R;_lengths;_mod;constructor(e,a={}){if(e<=R)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,ee(a,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let r=D(a,"BITS"),c=D(a,"sqrt"),o=D(a,"isLE"),i=D(a,"allowedLengths"),l=D(a,"modFromBytes");typeof r=="number"&&(n=r),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),i&&(this._lengths=Object.freeze(i.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:f}=Wr(e,n);if(f>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=f,Object.freeze(this)}create(e){return X(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return F<=e&&e<this.ORDER}is0(e){return e===F}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&R)===R}neg(e){return X(-e,this.ORDER)}eql(e,a){return e===a}sqr(e){return X(e*e,this.ORDER)}add(e,a){return X(e+a,this.ORDER)}sub(e,a){return X(e-a,this.ORDER)}mul(e,a){return X(e*a,this.ORDER)}pow(e,a){return ra(e,a,this.ORDER)}div(e,a){return X(e*Jt(a,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,a){return e+a}subN(e,a){return e-a}mulN(e,a){return e*a}inv(e){return Jt(e,this.ORDER)}sqrt(e){let a=Wt.get(this);return a||Wt.set(this,a=Jr(this.ORDER)),a(this,e)}toBytes(e){return this.isLE?Vn(e,this.BYTES):hn(e,this.BYTES)}fromBytes(e,a=!1){P(e),Z(a,"skipValidation");let{_lengths:n,BYTES:r,isLE:c,ORDER:o,_mod:i}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(r);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let l=c?Fn(e):re(e);if(i&&(l=X(l,o)),!a&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return Xn(this,e,!0)}cmov(e,a,n){return Z(n,"condition"),n?a:e}};function Me(t,e={}){return Object.freeze(mn.prototype),new mn(t,e)}function ca(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=R)throw new Error("field order must be greater than 1");let e=Ie(t-R);return Math.ceil(e/8)}function gn(t){let e=ca(t);return e+Math.ceil(e/2)}function bn(t,e,a=!1){P(t),Z(a,"isLE");let n=t.length,r=ca(e),c=Math.max(gn(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let o=a?Fn(t):re(t),i=X(o,e-R)+R;return a?Vn(i,r):hn(i,r)}var Wn=BigInt(0),Ze=BigInt(1),eo=BigInt(4),Jn=16,la=128,no=5,da=2**31;function Se(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);ve(e.fromAffine,"Point.fromAffine"),ve(e.fromBytes,"Point.fromBytes"),ve(e.fromHex,"Point.fromHex"),pe(e.BASE,"Point.BASE"),pe(e.ZERO,"Point.ZERO"),Le(e.Fp),Le(e.Fn)}function fa(t,e){Se(t),pa(e,t);let a=Xn(t.Fp,e.map(n=>n.Z));return e.map((n,r)=>t.fromAffine(n.toAffine(a[r])))}function to(t,e,a=1){if(me(t,"windowSize"),t<a||t>e)throw new RangeError("invalid window size, expected ["+a+".."+e+"], got W="+t)}function ao(t,e){let a=t*(4*e+128);if(a>da)throw new RangeError("invalid window size: table would need ~"+Math.ceil(a/2**20)+" MiB, max "+da/2**20+" MiB")}function et(t,e){if(t!==void 0){ve(t,"randomBytes");try{let a=t(e);if(!He(a)||a.length!==e)return}catch{return}return t}}function pa(t,e){dn(t,"points"),t.forEach((a,n)=>{if(!(a instanceof e))throw new Error("invalid point at index "+n)})}function ro(t,e,a){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,r)=>{if(!(a===void 0?e.isValid(n):he(n)&&n<a))throw new Error("invalid scalar at index "+r)})}var ha=new WeakMap;function Qn(t){return ha.get(t)||1}function oo(t,e){let a=t.double(),n=[t];for(let r=1;r<e;r++)n.push(n[r-1].add(a));return n}function io(t,e){let a=2**e,n=a/2,r=BigInt(a-1),c=[];for(;t>Wn;){let o=0;t&Ze&&(o=Number(t&r),o>=n&&(o-=a),t-=BigInt(o)),c.push(o),t>>=Ze}return c}function so(t,e,a){let n=2**e,r=n/2,c=BigInt(n-1),o=BigInt(e),i=[];for(let l=0;l<a;l++){let d=Number(t&c);t>>=o,d>r&&(d-=n,t+=Ze),i.push(d)}if(t!==Wn)throw new Error("invalid wnaf");return i}function co(t,e,a){let n=0;for(let c of a)n=Math.max(n,c.length);let r=t;for(let c=n-1;c>=0;c--){c!==n-1&&(r=r.double());for(let o=0;o<a.length;o++){let i=a[o][c];if(i){let l=e[o][Math.abs(i)-1>>1];r=r.add(i<0?l.negate():l)}}}return r}var yn=class{Point;BASE;ZERO;randomBytes;wnafPrecomputes=new WeakMap;baseCanBeBlinded;bits;constructor(e,a){Se(e),this.randomBytes=et(a,Jn),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,a,n){let r=Math.ceil(n/a)+1,c=2**(a-1),o=[],i=e;for(let l=0;l<r;l++){let d=i;for(let f=0;f<c;f++)o.push(d),d=d.add(i);i=o[o.length-1].double()}return{W:a,bits:n,windows:r,comp:o}}wnafCachedCT(e,a){let{W:n,windows:r,comp:c}=e,o=2**(n-1),i=so(a,n,r),l=this.ZERO,d=this.BASE;for(let f=0;f<r;f++){let p=i[f],s=f*o,u=Math.abs(p)-1,b=c[s];for(let v=1;v<o;v++)b=v===u?c[s+v]:b;let k=b.negate();p===0?d=d.add(c[s]):l=l.add(p<0?k:b)}return{p:l,f:d}}getWnafPrecomputes(e,a,n,r){let c=this.wnafPrecomputes.get(a),o=c?.find(i=>i.W===e&&i.bits===n);return o||(o=this.buildWnafTable(a,e,n),typeof r=="function"&&(o={...o,comp:r(o.comp)}),c||(c=[],this.wnafPrecomputes.set(a,c)),c.push(o)),o}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,a){if(this.assertPoint(e),!Kn(a,Ze,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,a,n,r){let c=Qn(e);return c===1?this.fixedWindowCT(e,a,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,r),a)}mulCT(e,a,n){return this.validateMulInput(e,a),this.runCT(e,a,this.bits,n)}mulCTBlinded(e,a,n){if(this.validateMulInput(e,a),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let r=this.Point.Fn.BITS+la,c=this.randomBytes(Jn);if(!He(c)||c.length!==Jn)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let o=a+re(c)*this.Point.Fn.ORDER;return this.runCT(e,o,r,n)}fixedWindowCT(e,a,n){let r=no,c=1<<r,o=$e(r),i=new Array(c);i[0]=this.ZERO;for(let f=1;f<c;f++)i[f]=i[f-1].add(e);let l=Math.ceil(n/r),d=this.ZERO;for(let f=l-1;f>=0;f--){if(f!==l-1)for(let u=0;u<r;u++)d=d.double();let p=Number(a>>BigInt(f*r)&o),s=i[0];for(let u=1;u<c;u++)s=u===p?i[u]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,a){return this.randomBytes===void 0?!1:a===Ze?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,a,n,r){return this.shouldBlind(e,n)?this.mulCTBlinded(e,a,r):this.mulCT(e,a,r)}mulUnsafe(e,a,n){if(this.assertPoint(e),!he(a))throw new Error("invalid scalar");let r=Qn(e);if(r===1||a>=this.Point.Fn.ORDER)return wn(this.Point,[e],[a],!0);let c=this.getWnafPrecomputes(r,e,this.bits,n);return this.wnafCachedCT(c,a).p}setWindowSize(e,a){this.assertPoint(e),to(a,this.bits);let n=Math.ceil((this.bits+la)/a)+1;ao(n*2**(a-1),this.Point.Fp.BYTES),ha.set(e,a),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return Qn(e)!==1}};function wn(t,e,a,n=!1){if(Se(t),pa(e,t),Z(n,"allowOversized"),ro(a,t.Fn,n?t.Fn.ORDER**eo:void 0),e.length!==a.length)throw new Error("arrays of points and scalars must have equal length");let r=e.map(o=>oo(o,4)),c=a.map(o=>io(o,4));return co(t.ZERO,r,c)}function ua(t,e,a){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Le(e),e}else return Me(t,{isLE:a})}function ma(t,e,a={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);ee(a);let r=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",r]){let d=D(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(he(d)&&d!==Wn))throw new Error(`CURVE.${l} must be positive bigint`)}let o=ua(c.p,D(a,"Fp"),n),i=ua(c.n,D(a,"Fn"),n);for(let l of["Gx","Gy","a",r])if(!o.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:o,Fn:i}}function ga(t,e){return function(n){let r=t(n);return{secretKey:r,publicKey:e(r)}}}var kn=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,a){if(tn(e),ae(a,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=e.create();try{c=new Uint8Array(nn(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=e.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{Ve(r),c&&Ve(c)}}update(e){return ke(this),this.iHash.update(e),this}digestInto(e){ke(this),an(e,this),this.finished=!0;let a=e.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return ke(this),Ut(this)}_cloneInto(e){let a=e;e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=o,e.blockLen=i,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(a?.oHash),e.iHash=r._cloneInto(a?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},ba=(()=>{let t=((e,a,n)=>qt(new kn(e,a),n));return t.create=(e,a)=>new kn(e,a),t})();var lo=BigInt(0),nt=class extends Error{constructor(e=""){super(e)}},le={Err:nt,_tlv:{encode:(t,e)=>{let{Err:a}=le;if(Ye(t,"tag"),t<0||t>255)throw new a("tlv.encode: wrong tag");if($t(e,"data"),e.length&1)throw new a("tlv.encode: unpadded data");let n=e.length/2,r=Ge(n);if(r.length/2&128)throw new a("tlv.encode: long form length too big");let c=n>127?Ge(r.length/2|128):"";return Ge(t)+c+r+e},decode(t,e){let{Err:a}=le;e=P(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new a("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new a("tlv.decode: wrong tlv");let r=e[n++],c=!!(r&128),o=0;if(!c)o=r;else{let l=r&127;if(!l)throw new a("tlv.decode(long): indefinite length not supported");if(l>4)throw new a("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new a("tlv.decode: length bytes not complete");if(d[0]===0)throw new a("tlv.decode(long): zero leftmost byte");for(let f of d)o=o<<8|f;if(n+=l,o<128)throw new a("tlv.decode(long): not minimal encoding")}let i=e.subarray(n,n+o);if(i.length!==o)throw new a("tlv.decode: wrong value length");return{v:i,l:e.subarray(n+o)}}},_int:{encode(t){let{Err:e}=le;if(pn(t),t<lo)throw new e("integer: negative integers are not allowed");let a=Ge(t);if(Number.parseInt(a[0],16)&8&&(a="00"+a),a.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return a},decode(t){let{Err:e}=le;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return re(t)}},toSig(t,e){let{Err:a,_int:n,_tlv:r}=le;if(e!==void 0&&(me(e,"maxScalarBytes"),e<1))throw new a("invalid signature: maxScalarBytes must be positive");let c=P(t,void 0,"signature"),{v:o,l:i}=r.decode(48,c);if(i.length)throw new a("invalid signature: left bytes after parsing");let{v:l,l:d}=r.decode(2,o),{v:f,l:p}=r.decode(2,d);if(p.length)throw new a("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||f.length>e))throw new a("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(f)}},hexFromSig(t){let{_tlv:e,_int:a}=le;ee(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,a.encode(t.r)),r=e.encode(2,a.encode(t.s)),c=n+r;return e.encode(48,c)}},vn=(Object.freeze(le._tlv),Object.freeze(le._int),Object.freeze(le));var ya=(t,e)=>(t+(t>=0?e:-e)/wa)/e;function uo(t,e,a){Yn("scalar",t,de,a);let[[n,r],[c,o]]=e,i=ya(o*t,a),l=ya(-r*t,a),d=t-i*n-l*c,f=-i*r-l*o,p=d<de,s=f<de;p&&(d=-d),s&&(f=-f);let u=$e(Math.ceil(Ie(a)/2))+xe;if(d<de||d>=u||f<de||f>=u)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:p,k1:d,k2neg:s,k2:f}}function at(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function tt(t,e){ee(t);let a={};for(let n of Object.keys(e)){let r=D(t,n);a[n]=r===void 0?e[n]:r}return Z(a.lowS,"lowS"),Z(a.prehash,"prehash"),a.format!==void 0&&at(a.format),a}var de=BigInt(0),xe=BigInt(1),wa=BigInt(2),xn=BigInt(3),fo=BigInt(4);function ka(t,e={}){let a=ma("weierstrass",t,e),n=a.Fp,r=a.Fn,c=a.CURVE,{h:o,n:i}=c;ee(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=D(e,"endo"),d=D(e,"allowInfinityPoint"),f=D(e,"clearCofactor"),p=D(e,"isTorsionFree"),s=D(e,"fromBytes"),u=D(e,"toBytes"),b=D(e,"randomBytes")??fn,k;if(l){let y=D(l,"beta"),h=D(l,"basises");if(!n.is0(c.a)||typeof y!="bigint"||!Array.isArray(h))throw new Error('invalid endo: expected "beta": bigint and "basises": array');k={beta:y,basises:h.map(m=>[...m])}}let v=xa(n,r);function T(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function A(y,h,m){if(h.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:g,y:w}=h.toAffine(),x=n.toBytes(g);if(Z(m,"isCompressed"),m){T();let C=!n.isOdd(w);return ce(va(C),x)}else return ce(Uint8Array.of(4),x,n.toBytes(w))}function oe(y){P(y,void 0,"Point");let{publicKey:h,publicKeyUncompressed:m}=v,g=y.length,w=y[0],x=y.subarray(1);if(d&&g===1&&w===0)return{x:n.ZERO,y:n.ZERO};if(g===h&&(w===2||w===3)){let C=n.fromBytes(x);if(!n.isValid(C))throw new RangeError("bad point: is not on curve, wrong x");let N=Y(C),E;try{E=n.sqrt(N)}catch(B){let j=B instanceof Error?": "+B.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+j)}if(n.is0(E))throw new RangeError("bad point: y=0");T();let S=n.isOdd(E);return(w&1)===1!==S&&(E=n.neg(E)),{x:C,y:E}}else if(g===m&&w===4){let C=n.BYTES,N=n.fromBytes(x.subarray(0,C)),E=n.fromBytes(x.subarray(C,C*2));if(!_e(N,E))throw new RangeError("bad point: is not on curve");if(n.is0(E))throw new RangeError("bad point: y=0");return{x:N,y:E}}else throw new RangeError(`bad point: got length ${g}, expected compressed=${h} or uncompressed=${m}`)}let ue=u===void 0?A:u,Ce=s===void 0?oe:s,ie=n.mul(c.b,xn),ne=n.is0(c.a)?y=>n.ZERO:y=>n.mul(c.a,y),je=n.eql(c.a,n.neg(n.mul(n.ONE,xn))),we=c.b;function Y(y){let h=n.sqr(y),m=n.mul(h,y);return n.add(n.add(m,n.mul(y,c.a)),c.b)}function _e(y,h){let m=n.sqr(h),g=Y(y);return n.eql(m,g)}if(!_e(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let De=n.mul(n.pow(c.a,xn),fo),En=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(De,En)))throw new Error("bad curve params: a or b");function Ee(y,h,m=!1){if(!n.isValid(h)||m&&n.is0(h))throw new RangeError(`bad point coordinate ${y}`);return typeof h=="object"&&h!==null?n.create(h):h}function fe(y){if(!(y instanceof M))throw new Error("Weierstrass Point expected")}function On(y){if(!k||!k.basises)throw new Error("no endo");return uo(y,k.basises,r.ORDER)}function qe(y,h,m,g){if(!r.isValid(g))throw new RangeError("invalid scalar: out of range");if(k){let{k1neg:w,k1:x,k2neg:C,k2:N}=On(g),E=new M(n.mul(m.X,k.beta),m.Y,m.Z);y.push(w?m.negate():m,C?E.negate():E),h.push(x,N)}else y.push(m),h.push(g)}let Oe=new WeakSet;class M{static BASE=new M(c.Gx,c.Gy,n.ONE);static ZERO=new M(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=r;X;Y;Z;constructor(h,m,g){this.X=Ee("x",h),this.Y=Ee("y",m,!0),this.Z=Ee("z",g),Object.freeze(this)}static CURVE(){return c}static fromAffine(h){let{x:m,y:g}=h||{};if(!h||!n.isValid(m)||!n.isValid(g))throw new Error("invalid affine point");if(h instanceof M)throw new Error("projective point not allowed");return n.is0(m)&&n.is0(g)?M.ZERO:new M(m,g,n.ONE)}static fromBytes(h){let m=M.fromAffine(Ce(P(h,void 0,"point")));return m.assertValidity(),m}static fromHex(h){return M.fromBytes(un(h))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(h=6,m=!0){return Z(m,"isLazy"),se.setWindowSize(this,h),m||this.multiply(xn),this}assertValidity(){let h=this;if(h.is0()){if(d&&n.is0(h.X)&&n.is0(h.Z))return;throw new RangeError("bad point: ZERO")}if(Oe.has(h))return;let{X:m,Y:g,Z:w}=h,x=n.sqr(w),C=n.mul(n.sqr(g),w),N=n.mul(n.sqr(m),m),E=n.add(n.add(N,ne(n.mul(m,x))),n.mul(c.b,n.mul(x,w)));if(!n.eql(C,E))throw new RangeError("bad point: equation left != right");if(!h.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");Oe.add(h)}hasEvenY(){let{y:h}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(h)}equals(h){fe(h);let{X:m,Y:g,Z:w}=this,{X:x,Y:C,Z:N}=h,E=n.eql(n.mul(m,N),n.mul(x,w)),S=n.eql(n.mul(g,N),n.mul(C,w));return E&&S}negate(){return new M(this.X,n.neg(this.Y),this.Z)}double(){let{X:h,Y:m,Z:g}=this;if(je){let B=n.sqr(h),j=n.sqr(m),z=n.sqr(g),_=n.mul(h,m);_=n.addN(_,_);let O=n.mul(h,g);O=n.addN(O,O);let I=n.mul(we,z);I=n.subN(I,O);let L=n.addN(I,I);return I=n.addN(L,I),L=n.subN(j,I),I=n.addN(j,I),I=n.mul(L,I),L=n.mul(L,_),_=n.addN(z,z),z=n.addN(z,_),O=n.mul(we,O),O=n.subN(O,z),O=n.subN(O,B),_=n.addN(O,O),O=n.addN(O,_),_=n.addN(B,B),B=n.addN(_,B),B=n.subN(B,z),B=n.mul(B,O),I=n.add(I,B),B=n.mul(m,g),B=n.addN(B,B),O=n.mul(B,O),L=n.sub(L,O),O=n.mul(B,j),O=n.add(O,O),O=n.add(O,O),new M(L,I,O)}let w=n.ZERO,x=n.ZERO,C=n.ZERO,N=n.mul(h,h),E=n.mul(m,m),S=n.mul(g,g),H=n.mul(h,m);return H=n.add(H,H),C=n.mul(h,g),C=n.add(C,C),w=ne(C),x=n.mul(ie,S),x=n.add(w,x),w=n.sub(E,x),x=n.add(E,x),x=n.mul(w,x),w=n.mul(H,w),C=n.mul(ie,C),S=ne(S),H=n.sub(N,S),H=ne(H),H=n.add(H,C),C=n.add(N,N),N=n.add(C,N),N=n.add(N,S),N=n.mul(N,H),x=n.add(x,N),S=n.mul(m,g),S=n.add(S,S),N=n.mul(S,H),w=n.sub(w,N),C=n.mul(S,E),C=n.add(C,C),C=n.add(C,C),new M(w,x,C)}add(h){fe(h);let{X:m,Y:g,Z:w}=this,{X:x,Y:C,Z:N}=h;if(je){let L=n.mul(m,x),V=n.mul(g,C),G=n.mul(w,N),Q=n.addN(m,g),W=n.addN(x,C);Q=n.mul(Q,W),W=n.addN(L,V),Q=n.subN(Q,W),W=n.addN(g,w);let q=n.addN(C,N);W=n.mul(W,q),q=n.addN(V,G),W=n.subN(W,q),q=n.addN(m,w);let U=n.addN(x,N);q=n.mul(q,U),U=n.addN(L,G),U=n.subN(q,U);let te=n.mul(we,G);return q=n.subN(U,te),te=n.addN(q,q),q=n.addN(q,te),te=n.subN(V,q),q=n.addN(V,q),U=n.mul(we,U),V=n.addN(G,G),G=n.addN(V,G),U=n.subN(U,G),U=n.subN(U,L),V=n.addN(U,U),U=n.addN(V,U),V=n.addN(L,L),L=n.addN(V,L),L=n.subN(L,G),V=n.mul(W,U),G=n.mul(L,U),U=n.mul(q,te),U=n.add(U,G),q=n.mul(Q,q),q=n.sub(q,V),te=n.mul(W,te),V=n.mul(Q,L),te=n.add(te,V),new M(q,U,te)}let E=n.ZERO,S=n.ZERO,H=n.ZERO,B=n.mul(m,x),j=n.mul(g,C),z=n.mul(w,N),_=n.add(m,g),O=n.add(x,C);_=n.mul(_,O),O=n.add(B,j),_=n.sub(_,O),O=n.add(m,w);let I=n.add(x,N);return O=n.mul(O,I),I=n.add(B,z),O=n.sub(O,I),I=n.add(g,w),E=n.add(C,N),I=n.mul(I,E),E=n.add(j,z),I=n.sub(I,E),H=ne(O),E=n.mul(ie,z),H=n.add(E,H),E=n.sub(j,H),H=n.add(j,H),S=n.mul(E,H),j=n.add(B,B),j=n.add(j,B),z=ne(z),O=n.mul(ie,O),j=n.add(j,z),z=n.sub(B,z),z=ne(z),O=n.add(O,z),B=n.mul(j,O),S=n.add(S,B),B=n.mul(I,O),E=n.mul(_,E),E=n.sub(E,B),B=n.mul(_,j),H=n.mul(I,H),H=n.add(H,B),new M(E,S,H)}subtract(h){return fe(h),this.add(h.negate())}is0(){return this.equals(M.ZERO)}multiply(h){if(!r.isValidNot0(h))throw new RangeError("invalid scalar: out of range");let{p:m,f:g}=se.mulSecret(this,h,o,Ae);return Ae([m,g])[0]}multiplyUnsafe(h){let m=this,g=h;if(!r.isValid(g))throw new RangeError("invalid scalar: out of range");if(g===de||m.is0())return M.ZERO;if(g===xe)return m;if(se.hasWindowSize(this))return se.mulUnsafe(m,g,Ae);let w=[],x=[];return qe(w,x,m,g),wn(M,w,x)}mulAddUnsafe(h,m,g){fe(m);let w=[],x=[];return qe(w,x,this,h),qe(w,x,m,g),wn(M,w,x)}toAffine(h){let m=this,g=h;if(g!=null&&!n.isValid(g))throw new RangeError('"invertedZ" expected valid field element');let{X:w,Y:x,Z:C}=m;if(n.eql(C,n.ONE))return{x:w,y:x};let N=m.is0();g==null&&(g=N?n.ONE:n.inv(C));let E=n.mul(w,g),S=n.mul(x,g),H=n.mul(C,g);if(N)return{x:n.ZERO,y:n.ZERO};if(!n.eql(H,n.ONE))throw new Error("invZ was invalid");return{x:E,y:S}}isTorsionFree(){return o===xe?!0:p?p(M,this):se.mulUnsafe(this,i).is0()}clearCofactor(){return o===xe?this:f?f(M,this):o<r.ORDER?this.multiplyUnsafe(o):se.mulUnsafe(this,o,Ae)}isSmallOrder(){return o===xe?this.is0():this.clearCofactor().is0()}toBytes(h=!0){return Z(h,"isCompressed"),this.assertValidity(),ue(M,this,h)}toHex(h=!0){return Pn(this.toBytes(h))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let Ae=y=>fa(M,y),se=new yn(M,b);return se.bits>=6&&M.BASE.precompute(6),Object.freeze(M.prototype),Object.freeze(M),M}function va(t){return Uint8Array.of(t?2:3)}function xa(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function po(t,e={}){Se(t),ee(e,{},{randomBytes:"function"});let{Fn:a}=t,n=D(e,"randomBytes")??fn,r=Object.assign(xa(t.Fp,a),{seed:Math.max(gn(a.ORDER),16)});function c(u){try{let b=a.fromBytes(u);return a.isValidNot0(b)}catch{return!1}}function o(u,b){let{publicKey:k,publicKeyUncompressed:v}=r;b!==void 0&&Z(b,"isCompressed");try{let T=u.length;return b===!0&&T!==k||b===!1&&T!==v?!1:!t.fromBytes(u).is0()}catch{return!1}}function i(u){return u=u===void 0?n(r.seed):u,bn(P(u,r.seed,"seed"),a.ORDER)}function l(u,b=!0){return t.BASE.multiply(a.fromBytes(u)).toBytes(b)}function d(u){let{secretKey:b,publicKey:k,publicKeyUncompressed:v}=r,T=a._lengths;if(!He(u))return;let A=P(u,void 0,"key").length,oe=A===k||A===v,ue=A===b||!!T?.includes(A);if(!(oe&&ue))return oe}function f(u,b,k=!0){if(d(u)===!0)throw new Error("first arg must be private key");if(d(b)===!1)throw new Error("second arg must be public key");let v=a.fromBytes(u),T=t.fromBytes(b);if(T.is0())throw new Error("invalid public key: point at infinity");return T.multiply(v).toBytes(k)}let p={isValidSecretKey:c,isValidPublicKey:o,randomSecretKey:i},s=ga(i,l);return Object.freeze(p),Object.freeze(r),Object.freeze({getPublicKey:l,getSharedSecret:f,keygen:s,Point:t,utils:p,lengths:r})}function Ta(t,e,a={}){Se(t);let n=e;tn(n),ee(a,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let r=Object.create(null);for(let y of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let h=D(a,y);h!==void 0&&(r[y]=h)}let c=r.randomBytes===void 0?fn:r.randomBytes,o=r.hmac===void 0?(y,h)=>ba(n,y,h):r.hmac,{Fp:i,Fn:l}=t,{ORDER:d,BITS:f}=l,p=gn(d),s=et(c,p),{keygen:u,getPublicKey:b,getSharedSecret:k,utils:v,lengths:T}=po(t,r),A={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},oe=d*wa+xe<i.ORDER;function ue(y){let h=d>>xe;return y>h}function Ce(y,h){if(!l.isValidNot0(h))throw new Error(`invalid signature ${y}: out of range 1..Point.Fn.ORDER`);return h}function ie(){if(!i.isOdd)throw new Error("Field doesn't support isOdd")}function ne(y,h,m){return ie(),(y===m?0:2)|Number(i.isOdd(h))}function je(){if(oe)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function we(y,h){at(h);let m=T.signature,g=h==="compact"?m:h==="recovered"?m+1:void 0;return P(y,g)}class Y{r;s;recovery;constructor(h,m,g){if(this.r=Ce("r",h),this.s=Ce("s",m),g!=null){if(je(),![0,1,2,3].includes(g))throw new Error("invalid recovery id");this.recovery=g}Object.freeze(this)}static fromBytes(h,m=A.format){we(h,m);let g;if(m==="der"){if(h.length>2*l.BYTES+16)throw new vn.Err("invalid signature: DER signature too long");let{r:N,s:E}=vn.toSig(P(h),l.BYTES+1);return new Y(N,E)}m==="recovered"&&(g=h[0],m="compact",h=h.subarray(1));let w=T.signature/2,x=h.subarray(0,w),C=h.subarray(w,w*2);return new Y(l.fromBytes(x),l.fromBytes(C),g)}static fromHex(h,m){return this.fromBytes(un(h),m)}assertRecovery(){let{recovery:h}=this;if(h==null)throw new Error("invalid recovery id: must be present");return h}addRecoveryBit(h){return new Y(this.r,this.s,h)}recoverPublicKey(h){let{r:m,s:g}=this,w=this.assertRecovery(),x=w===2||w===3?m+d:m;if(!i.isValid(x))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let C=i.toBytes(x),N=t.fromBytes(ce(va((w&1)===0),C)),E=l.inv(x),S=De(P(h,void 0,"msgHash")),H=l.create(-S*E),B=l.create(g*E),j=t.BASE.mulAddUnsafe(H,N,B);if(j.is0())throw new Error("invalid recovery: point at infinify");return j.assertValidity(),j}hasHighS(){return ue(this.s)}toBytes(h=A.format){if(at(h),h==="der")return un(vn.hexFromSig(this));let{r:m,s:g}=this,w=l.toBytes(m),x=l.toBytes(g);return h==="recovered"?(je(),ce(Uint8Array.of(this.assertRecovery()),w,x)):ce(w,x)}toHex(h){return Pn(this.toBytes(h))}}Object.freeze(Y.prototype),Object.freeze(Y);let _e=r.bits2int===void 0?function(h){if(h.length>8192)throw new Error("input is too large");let m=re(h),g=h.length*8-f;return g>0?m>>BigInt(g):m}:r.bits2int,De=r.bits2int_modN===void 0?function(h){return l.create(_e(h))}:r.bits2int_modN,En=$e(f);function Ee(y){return Yn("num < 2^"+f,y,de,En),l.toBytes(y)}function fe(y,h){return P(y,void 0,"message"),h?P(n(y),void 0,"prehashed message"):y}function On(y,h,m){let{lowS:g,prehash:w,extraEntropy:x,format:C}=tt(m,A);y=fe(y,w);let N=De(y),E=l.fromBytes(h);if(!l.isValidNot0(E))throw new Error("invalid private key");let S=[Ee(E),Ee(N)];if(x!==!1){let z=x===!0?c(T.secretKey):x;S.push(P(z,void 0,"extraEntropy"))}let H=ce(...S),B=N;function j(z){let _=_e(z);if(!l.isValidNot0(_))return;let O=t.BASE.multiply(_).toAffine(),I=l.create(O.x);if(I===de)return;let L;if(s!==void 0){let Q=re(bn(s(p),d)),W=l.inv(l.mul(Q,_)),q=l.mul(Q,B),U=l.mul(Q,E);L=l.create(W*l.create(q+U*I))}else{let Q=oa(_,d);L=l.create(Q*l.create(B+I*E))}if(L===de)return;let V=ne(O.x,O.y,I),G=L;return g&&ue(L)&&(G=l.neg(L),V^=1),new Y(I,G,oe?void 0:V)}return{seed:H,k2sig:j,format:C}}function qe(y,h,m={}){let{seed:g,k2sig:w,format:x}=On(y,h,m);return Xt(n.outputLen,l.BYTES,o)(g,w).toBytes(x)}let Oe;function M(){if(Oe!==void 0)return Oe;let y=[],h=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[m,g]of h)try{let w=m.toBytes(g).length;y.includes(w)||y.push(w)}catch{}return Oe=y}function Ae(y,h,m,g={}){let{lowS:w,prehash:x,format:C}=tt(g,A);m=P(m,void 0,"publicKey");let N=M();if(!N.includes(m.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${N.join(" or ")}, got length=${m.length}`);if(h=fe(h,x),!He(y)){let E=y instanceof Y?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+E)}we(y,C);try{let E=Y.fromBytes(y,C),S=t.fromBytes(m);if(S.is0()||w&&E.hasHighS())return!1;let{r:H,s:B}=E,j=De(h),z=l.inv(B),_=l.create(j*z),O=l.create(H*z),I=t.BASE.mulAddUnsafe(_,S,O);if(I.is0())return!1;let L=I.toAffine();return!(l.create(L.x)!==H||C==="recovered"&&E.recovery!==ne(L.x,L.y,H))}catch{return!1}}function se(y,h,m={}){let{prehash:g}=tt(m,A);return h=fe(h,g),Y.fromBytes(y,"recovered").recoverPublicKey(h).toBytes()}return Object.freeze({keygen:u,getPublicKey:b,getSharedSecret:k,utils:v,lengths:T,Point:t,sign:qe,verify:Ae,recoverPublicKey:se,Signature:Y,hash:n})}var ot={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ho={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Ca=BigInt(2);function mo(t){let e=ot.p,a=BigInt(3),n=BigInt(6),r=BigInt(11),c=BigInt(22),o=BigInt(23),i=BigInt(44),l=BigInt(88),d=t*t*t%e,f=d*d*t%e,p=J(f,a,e)*f%e,s=J(p,a,e)*f%e,u=J(s,Ca,e)*d%e,b=J(u,r,e)*u%e,k=J(b,c,e)*b%e,v=J(k,i,e)*k%e,T=J(v,l,e)*v%e,A=J(T,i,e)*k%e,oe=J(A,a,e)*f%e,ue=J(oe,o,e)*b%e,Ce=J(ue,n,e)*d%e,ie=J(Ce,Ca,e);if(!rt.eql(rt.sqr(ie),t))throw new Error("Cannot find square root");return ie}var rt=Me(ot.p,{sqrt:mo}),go=ka(ot,{Fp:rt,endo:ho}),Ea=Ta(go,Ke);var it=new Int32Array(new ArrayBuffer(64)),Oa=new Int32Array(32),Aa=new Int32Array(new ArrayBuffer(20)),Na=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function bo(t,e,a){t[e]=a,t[e+1]=a>>>8,t[e+2]=a>>>16,t[e+3]=a>>>24}function st(t,e){let a=t[0],n=a,r=t[1],c=r,o=t[2],i=o,l=t[3],d=l,f=t[4],p=f,s,u;s=(a+e[0]|0)+(r^(o^l))|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[5]|0)+(c^(i|~d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[1]|0)+(r^(o^l))|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[14]|0)+(c^(i|~d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[2]|0)+(r^(o^l))|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[7]|0)+(c^(i|~d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[3]|0)+(r^(o^l))|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[0]|0)+(c^(i|~d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[4]|0)+(r^(o^l))|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[9]|0)+(c^(i|~d))|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[5]|0)+(r^(o^l))|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[2]|0)+(c^(i|~d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[6]|0)+(r^(o^l))|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[11]|0)+(c^(i|~d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[7]|0)+(r^(o^l))|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[4]|0)+(c^(i|~d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[8]|0)+(r^(o^l))|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[13]|0)+(c^(i|~d))|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[9]|0)+(r^(o^l))|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[6]|0)+(c^(i|~d))|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[10]|0)+(r^(o^l))|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[15]|0)+(c^(i|~d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[11]|0)+(r^(o^l))|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[8]|0)+(c^(i|~d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[12]|0)+(r^(o^l))|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[1]|0)+(c^(i|~d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[13]|0)+(r^(o^l))|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[10]|0)+(c^(i|~d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[14]|0)+(r^(o^l))|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[3]|0)+(c^(i|~d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[15]|0)+(r^(o^l))|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[12]|0)+(c^(i|~d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[7]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[6]|0)+(c&d|i&~d)|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[4]|0)+(l^r&(o^l))|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[11]|0)+(c&d|i&~d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[13]|0)+(l^r&(o^l))|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[3]|0)+(c&d|i&~d)|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[1]|0)+(l^r&(o^l))|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[7]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[10]|0)+(l^r&(o^l))|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[0]|0)+(c&d|i&~d)|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[6]|0)+(l^r&(o^l))|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[13]|0)+(c&d|i&~d)|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[15]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[5]|0)+(c&d|i&~d)|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[3]|0)+(l^r&(o^l))|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[10]|0)+(c&d|i&~d)|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[12]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[14]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[0]|0)+(l^r&(o^l))|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[15]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[9]|0)+(l^r&(o^l))|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[8]|0)+(c&d|i&~d)|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[5]|0)+(l^r&(o^l))|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[12]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[2]|0)+(l^r&(o^l))|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[4]|0)+(c&d|i&~d)|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[14]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[9]|0)+(c&d|i&~d)|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[11]|0)+(l^r&(o^l))|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[1]|0)+(c&d|i&~d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[8]|0)+(l^r&(o^l))|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[2]|0)+(c&d|i&~d)|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[3]|0)+((r|~o)^l)|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[15]|0)+((c|~i)^d)|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[10]|0)+((r|~o)^l)|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[5]|0)+((c|~i)^d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[14]|0)+((r|~o)^l)|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[1]|0)+((c|~i)^d)|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[4]|0)+((r|~o)^l)|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[3]|0)+((c|~i)^d)|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[9]|0)+((r|~o)^l)|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[7]|0)+((c|~i)^d)|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[15]|0)+((r|~o)^l)|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[14]|0)+((c|~i)^d)|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[8]|0)+((r|~o)^l)|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[6]|0)+((c|~i)^d)|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[1]|0)+((r|~o)^l)|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[9]|0)+((c|~i)^d)|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[2]|0)+((r|~o)^l)|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[11]|0)+((c|~i)^d)|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[7]|0)+((r|~o)^l)|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[8]|0)+((c|~i)^d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[0]|0)+((r|~o)^l)|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[12]|0)+((c|~i)^d)|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[6]|0)+((r|~o)^l)|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[2]|0)+((c|~i)^d)|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[13]|0)+((r|~o)^l)|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[10]|0)+((c|~i)^d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[11]|0)+((r|~o)^l)|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[0]|0)+((c|~i)^d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[5]|0)+((r|~o)^l)|0,u=(s<<7|s>>>25)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[4]|0)+((c|~i)^d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[12]|0)+((r|~o)^l)|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[13]|0)+((c|~i)^d)|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[1]|0)+(r&l|o&~l)|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[8]|0)+(d^c&(i^d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[9]|0)+(r&l|o&~l)|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[6]|0)+(d^c&(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[11]|0)+(r&l|o&~l)|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[4]|0)+(d^c&(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[10]|0)+(r&l|o&~l)|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[1]|0)+(d^c&(i^d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[0]|0)+(r&l|o&~l)|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[3]|0)+(d^c&(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[8]|0)+(r&l|o&~l)|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[11]|0)+(d^c&(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[12]|0)+(r&l|o&~l)|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[15]|0)+(d^c&(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[4]|0)+(r&l|o&~l)|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[0]|0)+(d^c&(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[13]|0)+(r&l|o&~l)|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[5]|0)+(d^c&(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[3]|0)+(r&l|o&~l)|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[12]|0)+(d^c&(i^d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[7]|0)+(r&l|o&~l)|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[2]|0)+(d^c&(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[15]|0)+(r&l|o&~l)|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[13]|0)+(d^c&(i^d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[14]|0)+(r&l|o&~l)|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[9]|0)+(d^c&(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[5]|0)+(r&l|o&~l)|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[7]|0)+(d^c&(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[6]|0)+(r&l|o&~l)|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[10]|0)+(d^c&(i^d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[2]|0)+(r&l|o&~l)|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[14]|0)+(d^c&(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[4]|0)+(r^(o|~l))|0,u=(s<<9|s>>>23)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[12]|0)+(c^(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[0]|0)+(r^(o|~l))|0,u=(s<<15|s>>>17)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[15]|0)+(c^(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[5]|0)+(r^(o|~l))|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[10]|0)+(c^(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[9]|0)+(r^(o|~l))|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[4]|0)+(c^(i^d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[7]|0)+(r^(o|~l))|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[1]|0)+(c^(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[12]|0)+(r^(o|~l))|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[5]|0)+(c^(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[2]|0)+(r^(o|~l))|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[8]|0)+(c^(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[10]|0)+(r^(o|~l))|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[7]|0)+(c^(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[14]|0)+(r^(o|~l))|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[6]|0)+(c^(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[1]|0)+(r^(o|~l))|0,u=(s<<12|s>>>20)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[2]|0)+(c^(i^d))|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[3]|0)+(r^(o|~l))|0,u=(s<<13|s>>>19)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[13]|0)+(c^(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[8]|0)+(r^(o|~l))|0,u=(s<<14|s>>>18)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[14]|0)+(c^(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[11]|0)+(r^(o|~l))|0,u=(s<<11|s>>>21)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[0]|0)+(c^(i^d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[6]|0)+(r^(o|~l))|0,u=(s<<8|s>>>24)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[3]|0)+(c^(i^d))|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[15]|0)+(r^(o|~l))|0,u=(s<<5|s>>>27)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[9]|0)+(c^(i^d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[13]|0)+(r^(o|~l))|0,u=(s<<6|s>>>26)+f|0,a=f,f=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[11]|0)+(c^(i^d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,u=(t[1]+o|0)+d|0,t[1]=(t[2]+l|0)+p|0,t[2]=(t[3]+f|0)+n|0,t[3]=(t[4]+a|0)+c|0,t[4]=(t[0]+r|0)+i|0,t[0]=u}function yo(t,e,a,n){let r=0;for(;r+4<=e;r+=4)a[r>>>2]=t[r]|t[r+1]<<8|t[r+2]<<16|t[r+3]<<24;let c=0,o=0;for(;r<e;r++,o+=8)c|=t[r]<<o;a[r>>>2]=c|128<<o;let i=e>55;if(a[i?30:14]=e*8,n.set(Na),st(n,a),i){for(let d=0;d<16;d++)a[d]=a[d+16];st(n,a)}let l=new Uint8Array(20);for(let d=0;d<5;d++)bo(l,4*d,n[d]);return l}function wo(t,e){try{return yo(t,e,Oa,Aa)}finally{let a=e>55?32:16;for(let n=0;n<a;n++)Oa[n]=0;for(let n=0;n<5;n++)Aa[n]=0}}var ct=class extends Be{S=Na.slice();constructor(){super(64,20,8,!0)}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,a){for(let n=0;n<16;n++,a+=4)it[n]=e.getInt32(a,!0);st(this.S,it)}roundClean(){for(let e=0;e<16;e++)it[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<5;e++)this.S[e]=0}},ko=sn(()=>new ct);function vo(t){return on(t,119,wo)}var Ba=vo(ko);var dt=St(Ke),lt=41,xo=100,To=169;var Ha=t=>Nt(t,Bt),Co=t=>Ba(Ke(t)),Eo=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Oo=t=>{let e=new Uint8Array(21);return e[0]=lt,e.set(Co(t),1),dt.encode(e)};function ut(t){try{let e=dt.decode(String(t).trim());return e.length!==21||e[0]!==lt&&e[0]!==xo?null:{kind:e[0]===lt?"key":"script",hash:Eo(e.slice(1))}}catch{return null}}function Ia(t){let e=dt.decode(String(t).trim());if(e[0]!==To||!(e.length===33||e.length===34&&e[33]===1))throw new Error("This is not an HTMLCOIN private key.");let a=e.slice(1,33);return{priv:a,address:Oo(Ea.getPublicKey(a,e.length===34))}}var fs=new TextEncoder,ps=new TextDecoder;var Xe=`Home
Wallet
Spin
News
Support
Your keys stay on your device. We cannot see them, and we cannot recover a lost phrase.
Test version. Crypto can lose value.
Loading…
Network
Copying the chain
Chain is paused
Chain is running
Node is offline
of {0} blocks
{0}% copied. Latest block here: {1}. Connected nodes: {2}.
We cannot reach the node right now.
No new blocks are arriving, so payments cannot be confirmed yet.
Start here
Open your wallet and see your assets.
Create a wallet, or open your old one with its 12 words.
Lucky Spin
Try the wheel for free. No coins are used.
Check any address
HTMLCOIN address
Check balance
This is not an HTMLCOIN address.
Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.
Balance on {0}, the latest block we have.
The node is offline, so this may be old.
Token balances could not be loaded.
Still maturing from staking or mining: {0} HTML
Open this page with https
The wallet needs a secure connection before it can create keys.
Your HTMLCOIN wallet
The wallet is made on this device. Your phrase and keys are never sent to us.
Create new wallet
I already have a wallet
Test version
You can receive and view coins. Sending opens after the chain is running again. Do not move large amounts here yet.
Write down these 12 words
Write them on paper, in this order. Anyone with these words can take your coins. If you lose them, nobody can bring the wallet back.
I wrote them down
Cancel
One of the words does not match your paper. Check and try again.
Check your words
Word number {0}
Continue
Start again
Save wallet
Use at least 10 characters.
The two passwords are different.
Lock this device
This password protects the wallet on this device only. Your 12 words or private key can still open the wallet anywhere.
New password
Same password again
This is not an HTMLCOIN private key.
Open with a private key
Private key (WIF)
Use 12 words
These words are not a valid phrase. Check the spelling and the order.
Open your old wallet
Your 12 words
Old web wallet password
Leave this empty if your words came from the mobile wallet or from this site. The old HTMLCOIN web wallet mixed its password into the phrase, so without it a different, empty wallet opens.
Use a private key
Choose your address
The web wallet used the first address. The mobile wallet could use any of these ten.
Balances are not final until the chain copy is finished.
Back
Refresh
Copied
Select and copy it by hand
Copy address
Your assets
Send
Sending opens after the chain is running again.
Receive
Backup and safety
Show my backup
Remove from this device
Password
Make sure nobody can see your screen. Never type these words on another website or send them to anyone.
Show
Your backup
You also need the old web wallet password that you typed when you opened this wallet.
Address number {0} in the list.
This closes by itself after one minute.
Hide
The wallet is deleted from this browser. You can open it again only with your 12 words or private key.
Remove
Please confirm that you have your backup.
I have my backup on paper
Wrong password.
Lucky Spin demo
You
Player {0}
Ten demo players, one winner.
Spin for free
Spinning…
Player {0} wins this demo round.
You win this demo round!
This is only a demo. No coins are paid or won. Rounds with HTMLCOIN are not open.
News from the team
NEW
No news yet. Updates about the restart will appear here.
Your tickets
Removed by the team
New reply
Closed
Waiting for the team
Answered
Ask the team
Never send your 12 words, private key or password.
The team will never ask for them.
Topic
Node and mining
Tokens
Other
Subject
Message
Send ticket
Write a subject and a message.
Your message contains a wallet phrase or private key. Remove it. Support never needs it.
Open a ticket from another device
Ticket code
Open ticket
Ticket sent
It is saved on this device. To read the answer on another device, keep this code. Anyone with the code can read the ticket.
Ticket {0}
HTMLCOIN team
Visitor
Your reply
Send reply
Forget on this device
Something went wrong. Please try again.
Too many tries. Please wait and try again.
Ticket not found. Check the code.
The node is busy or offline. Try again soon.
HRC20 tokens
Contract
Total supply
Holders
Transfers
No market price
We have no trading price for this token, so no market value is shown.
Our node has not reached this token yet.
`;var La=`Simula
Wallet
Spin
Balita
Tulong
Nananatili sa iyong device ang mga susi. Hindi namin nakikita ang mga ito, at hindi namin mababawi ang nawalang mga salita.
Pansubok na bersyon. Maaaring bumaba ang halaga ng crypto.
Naglo-load…
Network
Kinokopya ang chain
Nakahinto ang chain
Tumatakbo ang chain
Offline ang node
sa {0} block
{0}% ang nakopya. Pinakabagong block dito: {1}. Mga nakakonektang node: {2}.
Hindi namin maabot ang node ngayon.
Walang dumarating na bagong block, kaya hindi pa makukumpirma ang mga bayad.
Magsimula rito
Buksan ang iyong wallet at tingnan ang iyong mga asset.
Gumawa ng wallet, o buksan ang luma gamit ang 12 salita nito.
Lucky Spin
Subukan ang gulong nang libre. Walang coin na ginagamit.
Suriin ang anumang address
HTMLCOIN address
Tingnan ang balanse
Hindi ito HTMLCOIN address.
Hindi pa ito pinal. Hanggang {0} pa lang ang mga block na nakopya ng aming node, kaya hindi pa kasama ang mga mas bagong coin.
Balanse noong {0}, ang pinakabagong block na mayroon kami.
Offline ang node, kaya maaaring luma na ito.
Hindi ma-load ang mga balanse ng token.
Hindi pa magagastos mula sa staking o pagmimina: {0} HTML
Buksan ang pahinang ito gamit ang https
Kailangan ng wallet ang ligtas na koneksiyon bago ito makagawa ng mga susi.
Ang iyong HTMLCOIN wallet
Sa device na ito ginagawa ang wallet. Hindi kailanman ipinapadala sa amin ang iyong mga salita at susi.
Gumawa ng bagong wallet
Mayroon na akong wallet
Pansubok na bersyon
Maaari kang tumanggap at tumingin ng mga coin. Magbubukas ang pagpapadala kapag tumatakbo na ulit ang chain. Huwag munang maglipat ng malalaking halaga rito.
Isulat ang 12 salitang ito
Isulat ang mga ito sa papel, ayon sa pagkakasunod-sunod. Makukuha ng sinumang may hawak ng mga salitang ito ang iyong mga coin. Kapag nawala mo ang mga ito, walang makapagbabalik ng wallet.
Naisulat ko na
Kanselahin
Hindi tugma sa iyong papel ang isa sa mga salita. Suriin at subukan muli.
Suriin ang iyong mga salita
Ika-{0} salita
Magpatuloy
Magsimula muli
I-save ang wallet
Gumamit ng hindi bababa sa 10 character.
Magkaiba ang dalawang password.
I-lock ang device na ito
Pinoprotektahan lang ng password na ito ang wallet sa device na ito. Mabubuksan pa rin kahit saan ang wallet gamit ang iyong 12 salita o private key.
Bagong password
Ulitin ang password
Hindi ito HTMLCOIN private key.
Buksan gamit ang private key
Private key (WIF)
Gamitin ang 12 salita
Hindi wasto ang mga salitang ito. Suriin ang baybay at pagkakasunod-sunod.
Buksan ang luma mong wallet
Ang iyong 12 salita
Password ng lumang web wallet
Iwanang blangko kung galing sa mobile wallet o sa site na ito ang iyong mga salita. Inihalo ng lumang HTMLCOIN web wallet ang password nito sa mga salita, kaya kung wala ito, ibang wallet na walang laman ang mabubuksan.
Gumamit ng private key
Piliin ang iyong address
Ang unang address ang ginamit ng web wallet. Maaaring gamitin ng mobile wallet ang alinman sa sampung ito.
Hindi pa pinal ang mga balanse hangga't hindi tapos ang pagkopya ng chain.
Bumalik
I-refresh
Nakopya
Piliin at kopyahin nang mano-mano
Kopyahin ang address
Ang iyong mga asset
Magpadala
Magbubukas ang pagpapadala kapag tumatakbo na ulit ang chain.
Tumanggap
Backup at kaligtasan
Ipakita ang aking backup
Alisin sa device na ito
Password
Tiyaking walang ibang nakakakita sa iyong screen. Huwag kailanman i-type ang mga salitang ito sa ibang website o ipadala kaninuman.
Ipakita
Ang iyong backup
Kailangan mo rin ang password ng lumang web wallet na itinype mo noong binuksan mo ang wallet na ito.
Ika-{0} address sa listahan.
Kusa itong magsasara pagkatapos ng isang minuto.
Itago
Buburahin ang wallet sa browser na ito. Mabubuksan mo lang ito muli gamit ang iyong 12 salita o private key.
Alisin
Kumpirmahin na mayroon kang backup.
Nasa papel ang aking backup
Mali ang password.
Demo ng Lucky Spin
Ikaw
Manlalaro {0}
Sampung manlalaro sa demo, isang panalo.
Paikutin nang libre
Umiikot…
Panalo si Manlalaro {0} sa demo na ito.
Panalo ka sa demo na ito!
Demo lamang ito. Walang coin na ibinabayad o napapanalunan. Hindi pa bukas ang mga round na may HTMLCOIN.
Balita mula sa team
BAGO
Wala pang balita. Dito lalabas ang mga update tungkol sa muling pagsisimula.
Ang iyong mga ticket
Inalis ng team
Bagong sagot
Sarado
Hinihintay ang team
Nasagot na
Magtanong sa team
Huwag kailanman ipadala ang iyong 12 salita, private key o password.
Hinding-hindi hihingin ng team ang mga ito.
Paksa
Node at pagmimina
Mga token
Iba pa
Pamagat
Mensahe
Ipadala ang ticket
Isulat ang pamagat at mensahe.
May mga salita ng wallet o private key sa iyong mensahe. Alisin ito. Hindi ito kailanman kailangan ng support.
Magbukas ng ticket mula sa ibang device
Code ng ticket
Buksan ang ticket
Naipadala na ang ticket
Naka-save ito sa device na ito. Para mabasa ang sagot sa ibang device, itago ang code na ito. Mababasa ng sinumang may code ang ticket.
Ticket {0}
HTMLCOIN team
Bisita
Ang iyong sagot
Ipadala ang sagot
Kalimutan sa device na ito
May nangyaring mali. Subukan muli.
Masyadong maraming pagsubok. Maghintay at subukan muli.
Hindi nakita ang ticket. Suriin ang code.
Abala o offline ang node. Subukan muli mamaya.
Mga HRC20 token
Kontrata
Kabuuang supply
Mga may hawak
Mga paglilipat
Walang presyo sa merkado
Wala kaming presyo ng kalakalan para sa token na ito, kaya walang ipinapakitang halaga sa merkado.
Hindi pa naaabot ng aming node ang token na ito.
`;var Ma=`ہوم
والٹ
سپن
خبریں
مدد
آپ کی کیز آپ کے ڈیوائس پر رہتی ہیں۔ ہم انہیں دیکھ نہیں سکتے، اور کھوئے ہوئے الفاظ واپس نہیں لا سکتے۔
آزمائشی ورژن۔ کرپٹو کی قیمت گر سکتی ہے۔
لوڈ ہو رہا ہے…
نیٹ ورک
چین کاپی ہو رہی ہے
چین رکی ہوئی ہے
چین چل رہی ہے
نوڈ بند ہے
{0} بلاکس میں سے
{0}% کاپی ہو گئی۔ یہاں کا تازہ ترین بلاک: {1}۔ جڑے ہوئے نوڈ: {2}۔
اس وقت نوڈ سے رابطہ نہیں ہو رہا۔
نئے بلاک نہیں آ رہے، اس لیے ادائیگیوں کی تصدیق ابھی نہیں ہو سکتی۔
یہاں سے شروع کریں
اپنا والٹ کھولیں اور اپنے اثاثے دیکھیں۔
نیا والٹ بنائیں، یا پرانا والٹ اس کے 12 الفاظ سے کھولیں۔
لکی سپن
پہیہ مفت آزمائیں۔ کوئی کوائن استعمال نہیں ہوتا۔
کوئی بھی ایڈریس چیک کریں
HTMLCOIN ایڈریس
بیلنس دیکھیں
یہ HTMLCOIN ایڈریس نہیں ہے۔
یہ حتمی نہیں۔ ہمارے نوڈ نے {0} تک کے بلاک کاپی کیے ہیں، اس لیے بعد کے کوائن ابھی شامل نہیں۔
{0} کا بیلنس، جو ہمارے پاس تازہ ترین بلاک ہے۔
نوڈ بند ہے، اس لیے یہ پرانا ہو سکتا ہے۔
ٹوکن بیلنس لوڈ نہیں ہو سکے۔
سٹیکنگ یا مائننگ کے وہ کوائن جو ابھی خرچ نہیں ہو سکتے: {0} HTML
یہ صفحہ https سے کھولیں
کیز بنانے سے پہلے والٹ کو محفوظ کنکشن چاہیے۔
آپ کا HTMLCOIN والٹ
والٹ اسی ڈیوائس پر بنتا ہے۔ آپ کے الفاظ اور کیز کبھی ہمیں نہیں بھیجی جاتیں۔
نیا والٹ بنائیں
میرے پاس پہلے سے والٹ ہے
آزمائشی ورژن
آپ کوائن وصول کر سکتے اور دیکھ سکتے ہیں۔ بھیجنا چین دوبارہ چلنے کے بعد کھلے گا۔ ابھی یہاں بڑی رقم نہ لائیں۔
یہ 12 الفاظ لکھ لیں
انہیں اسی ترتیب سے کاغذ پر لکھیں۔ جس کے پاس یہ الفاظ ہوں وہ آپ کے کوائن لے سکتا ہے۔ اگر یہ کھو گئے تو کوئی والٹ واپس نہیں لا سکتا۔
میں نے لکھ لیے
منسوخ کریں
ایک لفظ آپ کے کاغذ سے نہیں ملتا۔ دیکھ کر دوبارہ کوشش کریں۔
اپنے الفاظ چیک کریں
لفظ نمبر {0}
آگے بڑھیں
دوبارہ شروع کریں
والٹ محفوظ کریں
کم از کم 10 حروف استعمال کریں۔
دونوں پاس ورڈ مختلف ہیں۔
اس ڈیوائس کو لاک کریں
یہ پاس ورڈ صرف اس ڈیوائس پر والٹ کی حفاظت کرتا ہے۔ آپ کے 12 الفاظ یا پرائیویٹ کی سے والٹ پھر بھی کہیں بھی کھل سکتا ہے۔
نیا پاس ورڈ
وہی پاس ورڈ دوبارہ
یہ HTMLCOIN پرائیویٹ کی نہیں ہے۔
پرائیویٹ کی سے کھولیں
پرائیویٹ کی (WIF)
12 الفاظ استعمال کریں
یہ الفاظ درست نہیں ہیں۔ ہجے اور ترتیب چیک کریں۔
اپنا پرانا والٹ کھولیں
آپ کے 12 الفاظ
پرانے ویب والٹ کا پاس ورڈ
اگر آپ کے الفاظ موبائل والٹ یا اسی سائٹ کے ہیں تو اسے خالی چھوڑ دیں۔ پرانا HTMLCOIN ویب والٹ اپنا پاس ورڈ الفاظ میں ملا دیتا تھا، اس لیے اس کے بغیر کوئی اور خالی والٹ کھلے گا۔
پرائیویٹ کی استعمال کریں
اپنا ایڈریس چنیں
ویب والٹ پہلا ایڈریس استعمال کرتا تھا۔ موبائل والٹ ان دس میں سے کوئی بھی استعمال کر سکتا تھا۔
چین کی کاپی مکمل ہونے تک بیلنس حتمی نہیں ہیں۔
واپس
تازہ کریں
کاپی ہو گیا
اسے خود منتخب کر کے کاپی کریں
ایڈریس کاپی کریں
آپ کے اثاثے
بھیجیں
بھیجنا چین دوبارہ چلنے کے بعد کھلے گا۔
وصول کریں
بیک اپ اور حفاظت
میرا بیک اپ دکھائیں
اس ڈیوائس سے ہٹائیں
پاس ورڈ
دیکھ لیں کہ کوئی آپ کی سکرین نہ دیکھ رہا ہو۔ یہ الفاظ کبھی کسی اور ویب سائٹ پر نہ لکھیں اور نہ کسی کو بھیجیں۔
دکھائیں
آپ کا بیک اپ
آپ کو پرانے ویب والٹ کا وہ پاس ورڈ بھی چاہیے ہو گا جو آپ نے یہ والٹ کھولتے وقت لکھا تھا۔
فہرست میں ایڈریس نمبر {0}۔
یہ ایک منٹ بعد خود بند ہو جائے گا۔
چھپائیں
والٹ اس براؤزر سے مٹ جائے گا۔ آپ اسے صرف اپنے 12 الفاظ یا پرائیویٹ کی سے دوبارہ کھول سکیں گے۔
ہٹائیں
تصدیق کریں کہ آپ کے پاس بیک اپ ہے۔
میرا بیک اپ کاغذ پر موجود ہے
پاس ورڈ غلط ہے۔
لکی سپن ڈیمو
آپ
کھلاڑی {0}
دس ڈیمو کھلاڑی، ایک فاتح۔
مفت گھمائیں
گھوم رہا ہے…
اس ڈیمو میں کھلاڑی {0} جیتا۔
اس ڈیمو میں آپ جیت گئے!
یہ صرف ڈیمو ہے۔ کوئی کوائن ادا نہیں ہوتا اور نہ جیتا جاتا ہے۔ HTMLCOIN والے راؤنڈ ابھی نہیں کھلے۔
ٹیم کی خبریں
نیا
ابھی کوئی خبر نہیں۔ چین دوبارہ چلانے کی خبریں یہاں آئیں گی۔
آپ کے ٹکٹ
ٹیم نے ہٹا دیا
نیا جواب
بند
ٹیم کے جواب کا انتظار
جواب آ گیا
ٹیم سے پوچھیں
اپنے 12 الفاظ، پرائیویٹ کی یا پاس ورڈ کبھی نہ بھیجیں۔
ٹیم یہ کبھی نہیں مانگے گی۔
موضوع
نوڈ اور مائننگ
ٹوکن
دیگر
عنوان
پیغام
ٹکٹ بھیجیں
عنوان اور پیغام لکھیں۔
آپ کے پیغام میں والٹ کے الفاظ یا پرائیویٹ کی ہے۔ اسے ہٹا دیں۔ سپورٹ کو اس کی کبھی ضرورت نہیں ہوتی۔
دوسرے ڈیوائس کا ٹکٹ کھولیں
ٹکٹ کوڈ
ٹکٹ کھولیں
ٹکٹ بھیج دیا گیا
یہ اس ڈیوائس پر محفوظ ہے۔ دوسرے ڈیوائس پر جواب پڑھنے کے لیے یہ کوڈ سنبھال لیں۔ جس کے پاس کوڈ ہو وہ ٹکٹ پڑھ سکتا ہے۔
ٹکٹ {0}
HTMLCOIN ٹیم
وزیٹر
آپ کا جواب
جواب بھیجیں
اس ڈیوائس سے بھلا دیں
کچھ غلط ہو گیا۔ دوبارہ کوشش کریں۔
بہت زیادہ کوششیں ہو گئیں۔ کچھ دیر بعد دوبارہ کوشش کریں۔
ٹکٹ نہیں ملا۔ کوڈ چیک کریں۔
نوڈ مصروف یا بند ہے۔ تھوڑی دیر بعد کوشش کریں۔
HRC20 ٹوکن
کنٹریکٹ
کل سپلائی
ہولڈرز
منتقلیاں
مارکیٹ قیمت نہیں
ہمارے پاس اس ٹوکن کی خرید و فروخت کی قیمت نہیں، اس لیے مارکیٹ ویلیو نہیں دکھائی جا رہی۔
ہمارا نوڈ ابھی اس ٹوکن تک نہیں پہنچا۔
`;var Sa=`होम
वॉलेट
स्पिन
समाचार
सहायता
आपकी कुंजियाँ आपके डिवाइस पर रहती हैं। हम उन्हें देख नहीं सकते और खोए हुए शब्द वापस नहीं ला सकते।
परीक्षण संस्करण। क्रिप्टो का मूल्य घट सकता है।
लोड हो रहा है…
नेटवर्क
चेन कॉपी हो रही है
चेन रुकी हुई है
चेन चल रही है
नोड बंद है
{0} ब्लॉक में से
{0}% कॉपी हुआ। यहाँ का नवीनतम ब्लॉक: {1}। जुड़े हुए नोड: {2}।
अभी नोड से संपर्क नहीं हो रहा।
नए ब्लॉक नहीं आ रहे, इसलिए भुगतान की पुष्टि अभी नहीं हो सकती।
यहाँ से शुरू करें
अपना वॉलेट खोलें और अपनी संपत्ति देखें।
नया वॉलेट बनाएँ, या पुराने को उसके 12 शब्दों से खोलें।
लकी स्पिन
पहिया मुफ़्त आज़माएँ। कोई कॉइन इस्तेमाल नहीं होता।
कोई भी पता जाँचें
HTMLCOIN पता
बैलेंस देखें
यह HTMLCOIN पता नहीं है।
यह अंतिम नहीं है। हमारे नोड ने {0} तक के ब्लॉक कॉपी किए हैं, इसलिए बाद के कॉइन अभी शामिल नहीं हैं।
{0} का बैलेंस, जो हमारे पास नवीनतम ब्लॉक है।
नोड बंद है, इसलिए यह पुराना हो सकता है।
टोकन बैलेंस लोड नहीं हो सके।
स्टेकिंग या माइनिंग के वे कॉइन जो अभी खर्च नहीं हो सकते: {0} HTML
यह पेज https से खोलें
कुंजियाँ बनाने से पहले वॉलेट को सुरक्षित कनेक्शन चाहिए।
आपका HTMLCOIN वॉलेट
वॉलेट इसी डिवाइस पर बनता है। आपके शब्द और कुंजियाँ हमें कभी नहीं भेजी जातीं।
नया वॉलेट बनाएँ
मेरे पास पहले से वॉलेट है
परीक्षण संस्करण
आप कॉइन प्राप्त कर सकते हैं और देख सकते हैं। भेजना चेन दोबारा चलने के बाद खुलेगा। अभी यहाँ बड़ी रकम न लाएँ।
ये 12 शब्द लिख लें
इन्हें इसी क्रम में कागज़ पर लिखें। जिसके पास ये शब्द हों, वह आपके कॉइन ले सकता है। खो जाने पर कोई भी वॉलेट वापस नहीं ला सकता।
मैंने लिख लिए
रद्द करें
एक शब्द आपके कागज़ से मेल नहीं खाता। जाँचकर फिर कोशिश करें।
अपने शब्द जाँचें
शब्द संख्या {0}
जारी रखें
फिर से शुरू करें
वॉलेट सहेजें
कम से कम 10 अक्षर इस्तेमाल करें।
दोनों पासवर्ड अलग हैं।
इस डिवाइस को लॉक करें
यह पासवर्ड केवल इस डिवाइस पर वॉलेट की रक्षा करता है। आपके 12 शब्दों या निजी कुंजी से वॉलेट फिर भी कहीं भी खुल सकता है।
नया पासवर्ड
वही पासवर्ड दोबारा
यह HTMLCOIN निजी कुंजी नहीं है।
निजी कुंजी से खोलें
निजी कुंजी (WIF)
12 शब्द इस्तेमाल करें
ये शब्द मान्य नहीं हैं। वर्तनी और क्रम जाँचें।
अपना पुराना वॉलेट खोलें
आपके 12 शब्द
पुराने वेब वॉलेट का पासवर्ड
अगर आपके शब्द मोबाइल वॉलेट या इसी साइट के हैं, तो इसे खाली छोड़ें। पुराना HTMLCOIN वेब वॉलेट अपना पासवर्ड शब्दों में मिला देता था, इसलिए उसके बिना कोई दूसरा खाली वॉलेट खुलेगा।
निजी कुंजी इस्तेमाल करें
अपना पता चुनें
वेब वॉलेट पहला पता इस्तेमाल करता था। मोबाइल वॉलेट इन दस में से कोई भी इस्तेमाल कर सकता था।
चेन की कॉपी पूरी होने तक बैलेंस अंतिम नहीं हैं।
वापस
ताज़ा करें
कॉपी हो गया
इसे खुद चुनकर कॉपी करें
पता कॉपी करें
आपकी संपत्ति
भेजें
भेजना चेन दोबारा चलने के बाद खुलेगा।
प्राप्त करें
बैकअप और सुरक्षा
मेरा बैकअप दिखाएँ
इस डिवाइस से हटाएँ
पासवर्ड
पक्का करें कि कोई आपकी स्क्रीन न देख रहा हो। ये शब्द कभी किसी दूसरी वेबसाइट पर न लिखें और किसी को न भेजें।
दिखाएँ
आपका बैकअप
आपको पुराने वेब वॉलेट का वह पासवर्ड भी चाहिए जो आपने यह वॉलेट खोलते समय लिखा था।
सूची में पता संख्या {0}।
यह एक मिनट बाद अपने आप बंद हो जाएगा।
छिपाएँ
वॉलेट इस ब्राउज़र से मिट जाएगा। इसे केवल अपने 12 शब्दों या निजी कुंजी से दोबारा खोल सकेंगे।
हटाएँ
पुष्टि करें कि आपके पास बैकअप है।
मेरा बैकअप कागज़ पर है
पासवर्ड गलत है।
लकी स्पिन डेमो
आप
खिलाड़ी {0}
दस डेमो खिलाड़ी, एक विजेता।
मुफ़्त घुमाएँ
घूम रहा है…
इस डेमो में खिलाड़ी {0} जीता।
इस डेमो में आप जीत गए!
यह केवल डेमो है। कोई कॉइन न दिया जाता है, न जीता जाता है। HTMLCOIN वाले राउंड अभी खुले नहीं हैं।
टीम के समाचार
नया
अभी कोई समाचार नहीं। चेन दोबारा चलाने की जानकारी यहाँ आएगी।
आपके टिकट
टीम ने हटा दिया
नया जवाब
बंद
टीम के जवाब का इंतज़ार
जवाब मिल गया
टीम से पूछें
अपने 12 शब्द, निजी कुंजी या पासवर्ड कभी न भेजें।
टीम इन्हें कभी नहीं माँगेगी।
विषय
नोड और माइनिंग
टोकन
अन्य
शीर्षक
संदेश
टिकट भेजें
शीर्षक और संदेश लिखें।
आपके संदेश में वॉलेट के शब्द या निजी कुंजी है। इसे हटाएँ। सहायता टीम को इसकी कभी ज़रूरत नहीं होती।
दूसरे डिवाइस का टिकट खोलें
टिकट कोड
टिकट खोलें
टिकट भेज दिया गया
यह इस डिवाइस पर सहेजा गया है। दूसरे डिवाइस पर जवाब पढ़ने के लिए यह कोड संभालकर रखें। जिसके पास कोड हो, वह टिकट पढ़ सकता है।
टिकट {0}
HTMLCOIN टीम
आगंतुक
आपका जवाब
जवाब भेजें
इस डिवाइस से भुला दें
कुछ गड़बड़ हुई। फिर कोशिश करें।
बहुत अधिक कोशिशें हुईं। रुककर फिर कोशिश करें।
टिकट नहीं मिला। कोड जाँचें।
नोड व्यस्त या बंद है। थोड़ी देर बाद कोशिश करें।
HRC20 टोकन
कॉन्ट्रैक्ट
कुल आपूर्ति
धारक
ट्रांसफ़र
बाज़ार मूल्य नहीं
हमारे पास इस टोकन का व्यापार मूल्य नहीं है, इसलिए बाज़ार मूल्य नहीं दिखाया गया है।
हमारा नोड अभी इस टोकन तक नहीं पहुँचा है।
`;var Ra=`الرئيسية
المحفظة
العجلة
الأخبار
الدعم
تبقى مفاتيحك على جهازك. لا يمكننا رؤيتها ولا استعادة كلمات مفقودة.
نسخة تجريبية. قد تفقد العملات المشفرة قيمتها.
جارٍ التحميل…
الشبكة
جارٍ نسخ السلسلة
السلسلة متوقفة
السلسلة تعمل
العقدة غير متصلة
من أصل {0} كتلة
نُسخ {0}%. أحدث كتلة هنا: {1}. العقد المتصلة: {2}.
لا يمكننا الوصول إلى العقدة الآن.
لا تصل كتل جديدة، لذلك لا يمكن تأكيد المدفوعات بعد.
ابدأ من هنا
افتح محفظتك وشاهد أصولك.
أنشئ محفظة، أو افتح القديمة بكلماتها الـ 12.
عجلة الحظ
جرّب العجلة مجانًا. لا تُستخدم أي عملات.
افحص أي عنوان
عنوان HTMLCOIN
عرض الرصيد
هذا ليس عنوان HTMLCOIN.
ليس نهائيًا. نسخت عقدتنا الكتل حتى {0}، لذلك لم تُحتسب العملات الأحدث بعد.
الرصيد في {0}، وهو تاريخ أحدث كتلة لدينا.
العقدة غير متصلة، لذلك قد يكون هذا قديمًا.
تعذّر تحميل أرصدة الرموز.
عملات من التخزين أو التعدين لا يمكن إنفاقها بعد: {0} HTML
افتح هذه الصفحة عبر https
تحتاج المحفظة إلى اتصال آمن قبل إنشاء المفاتيح.
محفظة HTMLCOIN الخاصة بك
تُنشأ المحفظة على هذا الجهاز. لا تُرسل كلماتك ومفاتيحك إلينا أبدًا.
إنشاء محفظة جديدة
لدي محفظة بالفعل
نسخة تجريبية
يمكنك استلام العملات وعرضها. يُفتح الإرسال بعد عودة السلسلة إلى العمل. لا تنقل مبالغ كبيرة إلى هنا الآن.
اكتب هذه الكلمات الـ 12
اكتبها على ورقة بهذا الترتيب. من يملك هذه الكلمات يستطيع أخذ عملاتك. إن فقدتها فلن يستطيع أحد استعادة المحفظة.
كتبتها
إلغاء
إحدى الكلمات لا تطابق ورقتك. تحقق وحاول مرة أخرى.
تحقق من كلماتك
الكلمة رقم {0}
متابعة
البدء من جديد
حفظ المحفظة
استخدم 10 أحرف على الأقل.
كلمتا المرور مختلفتان.
قفل هذا الجهاز
تحمي كلمة المرور هذه المحفظة على هذا الجهاز فقط. ما زالت كلماتك الـ 12 أو مفتاحك الخاص تفتح المحفظة في أي مكان.
كلمة مرور جديدة
كلمة المرور نفسها مرة أخرى
هذا ليس مفتاح HTMLCOIN خاصًا.
الفتح بمفتاح خاص
المفتاح الخاص (WIF)
استخدام 12 كلمة
هذه الكلمات غير صالحة. تحقق من الإملاء والترتيب.
افتح محفظتك القديمة
كلماتك الـ 12
كلمة مرور محفظة الويب القديمة
اتركها فارغة إذا كانت كلماتك من محفظة الهاتف أو من هذا الموقع. كانت محفظة الويب القديمة من HTMLCOIN تدمج كلمة مرورها مع الكلمات، ومن دونها تُفتح محفظة أخرى فارغة.
استخدام مفتاح خاص
اختر عنوانك
استخدمت محفظة الويب العنوان الأول. ويمكن لمحفظة الهاتف استخدام أي من هذه العشرة.
الأرصدة ليست نهائية حتى يكتمل نسخ السلسلة.
رجوع
تحديث
تم النسخ
حدّده وانسخه يدويًا
نسخ العنوان
أصولك
إرسال
يُفتح الإرسال بعد عودة السلسلة إلى العمل.
استلام
النسخة الاحتياطية والأمان
عرض نسختي الاحتياطية
إزالة من هذا الجهاز
كلمة المرور
تأكد من أن لا أحد يرى شاشتك. لا تكتب هذه الكلمات في موقع آخر ولا ترسلها إلى أي شخص.
عرض
نسختك الاحتياطية
تحتاج أيضًا إلى كلمة مرور محفظة الويب القديمة التي كتبتها عند فتح هذه المحفظة.
العنوان رقم {0} في القائمة.
يُغلق هذا تلقائيًا بعد دقيقة واحدة.
إخفاء
ستُحذف المحفظة من هذا المتصفح. لا يمكنك فتحها مجددًا إلا بكلماتك الـ 12 أو بمفتاحك الخاص.
إزالة
أكّد أن لديك نسخة احتياطية.
نسختي الاحتياطية مكتوبة على ورقة
كلمة المرور خاطئة.
تجربة عجلة الحظ
أنت
اللاعب {0}
عشرة لاعبين تجريبيين وفائز واحد.
أدر مجانًا
تدور…
فاز اللاعب {0} في هذه الجولة التجريبية.
فزت في هذه الجولة التجريبية!
هذه تجربة فقط. لا تُدفع عملات ولا تُربح. جولات HTMLCOIN غير مفتوحة.
أخبار الفريق
جديد
لا أخبار بعد. ستظهر هنا مستجدات إعادة التشغيل.
تذاكرك
أزالها الفريق
رد جديد
مغلقة
بانتظار الفريق
تم الرد
اسأل الفريق
لا ترسل أبدًا كلماتك الـ 12 أو مفتاحك الخاص أو كلمة المرور.
لن يطلبها الفريق منك أبدًا.
الموضوع
العقد والتعدين
الرموز
أخرى
العنوان
الرسالة
إرسال التذكرة
اكتب عنوانًا ورسالة.
تحتوي رسالتك على كلمات محفظة أو مفتاح خاص. احذفها. لا يحتاج إليها الدعم أبدًا.
فتح تذكرة من جهاز آخر
رمز التذكرة
فتح التذكرة
أُرسلت التذكرة
حُفظت على هذا الجهاز. لقراءة الرد على جهاز آخر احتفظ بهذا الرمز. يستطيع كل من لديه الرمز قراءة التذكرة.
التذكرة {0}
فريق HTMLCOIN
زائر
ردك
إرسال الرد
نسيانها على هذا الجهاز
حدث خطأ. حاول مرة أخرى.
محاولات كثيرة. انتظر ثم حاول مرة أخرى.
لم يُعثر على التذكرة. تحقق من الرمز.
العقدة مشغولة أو غير متصلة. حاول بعد قليل.
رموز HRC20
العقد
إجمالي المعروض
الحاملون
التحويلات
لا يوجد سعر سوق
ليس لدينا سعر تداول لهذا الرمز، لذلك لا نعرض قيمة سوقية.
لم تصل عقدتنا إلى هذا الرمز بعد.
`;var za=`خانه
کیف پول
گردونه
خبرها
پشتیبانی
کلیدهای شما روی دستگاه شما می‌مانند. ما آنها را نمی‌بینیم و نمی‌توانیم کلمات گم‌شده را بازگردانیم.
نسخه آزمایشی. ارزش رمزارز ممکن است کم شود.
در حال بارگذاری…
شبکه
در حال کپی زنجیره
زنجیره متوقف است
زنجیره در حال کار است
نود آفلاین است
از {0} بلاک
{0}% کپی شد. تازه‌ترین بلاک اینجا: {1}. نودهای متصل: {2}.
اکنون به نود دسترسی نداریم.
بلاک جدیدی نمی‌رسد، پس پرداخت‌ها هنوز تأیید نمی‌شوند.
از اینجا شروع کنید
کیف پول خود را باز کنید و دارایی‌ها را ببینید.
کیف پول بسازید یا کیف قدیمی را با 12 کلمه‌اش باز کنید.
گردونه شانس
گردونه را رایگان امتحان کنید. کوینی مصرف نمی‌شود.
بررسی هر آدرس
آدرس HTMLCOIN
دیدن موجودی
این آدرس HTMLCOIN نیست.
نهایی نیست. نود ما بلاک‌ها را تا {0} کپی کرده است، پس کوین‌های جدیدتر هنوز حساب نشده‌اند.
موجودی در {0}، تاریخ تازه‌ترین بلاکی که داریم.
نود آفلاین است، پس شاید این قدیمی باشد.
موجودی توکن‌ها بارگذاری نشد.
کوین‌های استیکینگ یا ماینینگ که هنوز قابل خرج نیستند: {0} HTML
این صفحه را با https باز کنید
کیف پول پیش از ساخت کلید به اتصال امن نیاز دارد.
کیف پول HTMLCOIN شما
کیف پول روی همین دستگاه ساخته می‌شود. کلمات و کلیدهای شما هرگز برای ما فرستاده نمی‌شوند.
ساخت کیف پول جدید
از قبل کیف پول دارم
نسخه آزمایشی
می‌توانید کوین دریافت کنید و ببینید. ارسال پس از کار کردن دوباره زنجیره باز می‌شود. فعلاً مبلغ زیاد به اینجا منتقل نکنید.
این 12 کلمه را بنویسید
آنها را به همین ترتیب روی کاغذ بنویسید. هر کس این کلمات را داشته باشد می‌تواند کوین‌های شما را بردارد. اگر گم شوند، هیچ‌کس نمی‌تواند کیف پول را بازگرداند.
نوشتم
لغو
یکی از کلمات با کاغذ شما یکی نیست. بررسی و دوباره تلاش کنید.
کلمات خود را بررسی کنید
کلمه شماره {0}
ادامه
شروع دوباره
ذخیره کیف پول
دست‌کم 10 نویسه وارد کنید.
دو گذرواژه یکسان نیستند.
قفل کردن این دستگاه
این گذرواژه فقط از کیف پول روی همین دستگاه محافظت می‌کند. 12 کلمه یا کلید خصوصی شما همچنان کیف پول را در هر جایی باز می‌کند.
گذرواژه جدید
تکرار گذرواژه
این کلید خصوصی HTMLCOIN نیست.
باز کردن با کلید خصوصی
کلید خصوصی (WIF)
استفاده از 12 کلمه
این کلمات معتبر نیستند. املا و ترتیب را بررسی کنید.
باز کردن کیف پول قدیمی
12 کلمه شما
گذرواژه کیف پول وب قدیمی
اگر کلمات شما از کیف پول موبایل یا همین سایت است، خالی بگذارید. کیف پول وب قدیمی HTMLCOIN گذرواژه را با کلمات ترکیب می‌کرد، پس بدون آن کیف پول دیگری و خالی باز می‌شود.
استفاده از کلید خصوصی
آدرس خود را انتخاب کنید
کیف پول وب از آدرس اول استفاده می‌کرد. کیف پول موبایل می‌توانست هر یک از این ده آدرس را به کار ببرد.
تا پایان کپی زنجیره، موجودی‌ها نهایی نیستند.
بازگشت
تازه‌سازی
کپی شد
خودتان انتخاب و کپی کنید
کپی آدرس
دارایی‌های شما
ارسال
ارسال پس از کار کردن دوباره زنجیره باز می‌شود.
دریافت
پشتیبان و ایمنی
نمایش نسخه پشتیبان
حذف از این دستگاه
گذرواژه
مطمئن شوید کسی صفحه شما را نمی‌بیند. این کلمات را هرگز در سایت دیگری ننویسید و برای کسی نفرستید.
نمایش
نسخه پشتیبان شما
به گذرواژه کیف پول وب قدیمی که هنگام باز کردن این کیف وارد کردید نیز نیاز دارید.
آدرس شماره {0} در فهرست.
این پس از یک دقیقه خودبه‌خود بسته می‌شود.
پنهان کردن
کیف پول از این مرورگر پاک می‌شود. فقط با 12 کلمه یا کلید خصوصی می‌توانید دوباره آن را باز کنید.
حذف
تأیید کنید که نسخه پشتیبان دارید.
نسخه پشتیبان را روی کاغذ دارم
گذرواژه نادرست است.
نمونه گردونه شانس
شما
بازیکن {0}
ده بازیکن نمونه، یک برنده.
چرخش رایگان
در حال چرخش…
بازیکن {0} این دور نمونه را برد.
شما این دور نمونه را بردید!
این فقط نمونه است. کوینی پرداخت یا برنده نمی‌شود. دورهای HTMLCOIN باز نیستند.
خبرهای تیم
جدید
هنوز خبری نیست. خبرهای راه‌اندازی دوباره اینجا می‌آید.
تیکت‌های شما
تیم آن را حذف کرد
پاسخ جدید
بسته
در انتظار تیم
پاسخ داده شد
پرسش از تیم
هرگز 12 کلمه، کلید خصوصی یا گذرواژه خود را نفرستید.
تیم هرگز آنها را نمی‌خواهد.
موضوع
نود و ماینینگ
توکن‌ها
دیگر
عنوان
پیام
ارسال تیکت
عنوان و پیام را بنویسید.
پیام شما کلمات کیف پول یا کلید خصوصی دارد. آن را پاک کنید. پشتیبانی هرگز به آن نیاز ندارد.
باز کردن تیکت از دستگاه دیگر
کد تیکت
باز کردن تیکت
تیکت فرستاده شد
روی این دستگاه ذخیره شد. برای خواندن پاسخ در دستگاه دیگر، این کد را نگه دارید. هر کس کد را داشته باشد می‌تواند تیکت را بخواند.
تیکت {0}
تیم HTMLCOIN
بازدیدکننده
پاسخ شما
ارسال پاسخ
فراموش کردن در این دستگاه
مشکلی پیش آمد. دوباره تلاش کنید.
تلاش‌ها زیاد بود. صبر کنید و دوباره تلاش کنید.
تیکت پیدا نشد. کد را بررسی کنید.
نود مشغول یا آفلاین است. کمی بعد تلاش کنید.
توکن‌های HRC20
قرارداد
کل عرضه
دارندگان
انتقال‌ها
قیمت بازار ندارد
قیمت معامله‌ای برای این توکن نداریم، پس ارزش بازار نشان داده نمی‌شود.
نود ما هنوز به این توکن نرسیده است.
`;var ja=`Inicio
Monedero
Ruleta
Noticias
Ayuda
Tus claves se quedan en tu dispositivo. No podemos verlas ni recuperar una frase perdida.
Versión de prueba. Las criptomonedas pueden perder valor.
Cargando…
Red
Copiando la cadena
La cadena está en pausa
La cadena está en marcha
El nodo está desconectado
de {0} bloques
{0}% copiado. Último bloque aquí: {1}. Nodos conectados: {2}.
Ahora no podemos conectar con el nodo.
No llegan bloques nuevos, así que los pagos aún no pueden confirmarse.
Empieza aquí
Abre tu monedero y mira tus activos.
Crea un monedero o abre el antiguo con sus 12 palabras.
Ruleta de la suerte
Prueba la ruleta gratis. No se usan monedas.
Consultar una dirección
Dirección HTMLCOIN
Ver saldo
Esto no es una dirección HTMLCOIN.
No es definitivo. Nuestro nodo ha copiado los bloques hasta el {0}, así que las monedas más recientes aún no cuentan.
Saldo al {0}, el último bloque que tenemos.
El nodo está desconectado, así que esto puede ser antiguo.
No se pudieron cargar los saldos de tokens.
Aún no se puede gastar, de staking o minería: {0} HTML
Abre esta página con https
El monedero necesita una conexión segura antes de crear claves.
Tu monedero HTMLCOIN
El monedero se crea en este dispositivo. Tu frase y tus claves nunca se nos envían.
Crear monedero nuevo
Ya tengo un monedero
Versión de prueba
Puedes recibir y ver monedas. Los envíos se abrirán cuando la cadena vuelva a funcionar. No traigas aquí grandes cantidades todavía.
Escribe estas 12 palabras
Escríbelas en papel, en este orden. Quien tenga estas palabras puede llevarse tus monedas. Si las pierdes, nadie puede recuperar el monedero.
Ya las escribí
Cancelar
Una de las palabras no coincide con tu papel. Revísala e inténtalo de nuevo.
Comprueba tus palabras
Palabra número {0}
Continuar
Empezar de nuevo
Guardar monedero
Usa al menos 10 caracteres.
Las dos contraseñas son distintas.
Bloquea este dispositivo
Esta contraseña protege el monedero solo en este dispositivo. Tus 12 palabras o tu clave privada siguen abriendo el monedero en cualquier lugar.
Contraseña nueva
Repite la contraseña
Esto no es una clave privada de HTMLCOIN.
Abrir con una clave privada
Clave privada (WIF)
Usar 12 palabras
Estas palabras no son una frase válida. Revisa la ortografía y el orden.
Abre tu monedero antiguo
Tus 12 palabras
Contraseña del monedero web antiguo
Déjalo vacío si tus palabras vienen del monedero móvil o de este sitio. El antiguo monedero web de HTMLCOIN mezclaba su contraseña con la frase; sin ella se abre otro monedero vacío.
Usar una clave privada
Elige tu dirección
El monedero web usaba la primera dirección. El móvil podía usar cualquiera de estas diez.
Los saldos no son definitivos hasta que termine la copia de la cadena.
Atrás
Actualizar
Copiado
Selecciónala y cópiala a mano
Copiar dirección
Tus activos
Enviar
Los envíos se abrirán cuando la cadena vuelva a funcionar.
Recibir
Copia de seguridad y protección
Mostrar mi copia
Quitar de este dispositivo
Contraseña
Asegúrate de que nadie vea tu pantalla. Nunca escribas estas palabras en otro sitio web ni se las envíes a nadie.
Mostrar
Tu copia de seguridad
También necesitas la contraseña del monedero web antiguo que escribiste al abrir este monedero.
Dirección número {0} de la lista.
Esto se cierra solo después de un minuto.
Ocultar
El monedero se borrará de este navegador. Solo podrás abrirlo de nuevo con tus 12 palabras o tu clave privada.
Quitar
Confirma que tienes tu copia de seguridad.
Tengo mi copia en papel
Contraseña incorrecta.
Demo de la ruleta
Tú
Jugador {0}
Diez jugadores de prueba, un ganador.
Girar gratis
Girando…
El jugador {0} gana esta ronda de prueba.
¡Ganas esta ronda de prueba!
Es solo una demo. No se pagan ni se ganan monedas. Las rondas con HTMLCOIN no están abiertas.
Noticias del equipo
NUEVO
Aún no hay noticias. Aquí aparecerán las novedades del reinicio.
Tus consultas
Eliminada por el equipo
Respuesta nueva
Cerrada
Esperando al equipo
Respondida
Pregunta al equipo
Nunca envíes tus 12 palabras, tu clave privada ni tu contraseña.
El equipo nunca te las pedirá.
Tema
Nodo y minería
Tokens
Otro
Asunto
Mensaje
Enviar consulta
Escribe un asunto y un mensaje.
Tu mensaje contiene una frase de monedero o una clave privada. Quítala. El equipo de ayuda nunca la necesita.
Abrir una consulta de otro dispositivo
Código de la consulta
Abrir consulta
Consulta enviada
Está guardada en este dispositivo. Para leer la respuesta en otro, guarda este código. Cualquiera que tenga el código puede leer la consulta.
Consulta {0}
Equipo HTMLCOIN
Visitante
Tu respuesta
Enviar respuesta
Olvidar en este dispositivo
Algo salió mal. Inténtalo de nuevo.
Demasiados intentos. Espera e inténtalo de nuevo.
No se encontró la consulta. Revisa el código.
El nodo está ocupado o desconectado. Inténtalo pronto.
Tokens HRC20
Contrato
Suministro total
Titulares
Transferencias
Sin precio de mercado
No tenemos un precio de negociación para este token, así que no mostramos valor de mercado.
Nuestro nodo aún no ha llegado a este token.
`;var _a=`Início
Carteira
Roleta
Notícias
Suporte
Suas chaves ficam no seu aparelho. Não podemos vê-las nem recuperar uma frase perdida.
Versão de teste. Criptomoedas podem perder valor.
Carregando…
Rede
Copiando a rede
A rede está pausada
A rede está funcionando
O nó está offline
de {0} blocos
{0}% copiado. Último bloco aqui: {1}. Nós conectados: {2}.
Não conseguimos acessar o nó agora.
Não chegam blocos novos, então os pagamentos ainda não podem ser confirmados.
Comece aqui
Abra sua carteira e veja seus ativos.
Crie uma carteira ou abra a antiga com as 12 palavras.
Roleta da sorte
Teste a roleta de graça. Nenhuma moeda é usada.
Consultar um endereço
Endereço HTMLCOIN
Ver saldo
Isto não é um endereço HTMLCOIN.
Não é definitivo. Nosso nó copiou os blocos até {0}, então as moedas mais novas ainda não foram contadas.
Saldo em {0}, o último bloco que temos.
O nó está offline, então isto pode estar antigo.
Não foi possível carregar os saldos de tokens.
Ainda não pode ser gasto, de staking ou mineração: {0} HTML
Abra esta página com https
A carteira precisa de uma conexão segura antes de criar chaves.
Sua carteira HTMLCOIN
A carteira é criada neste aparelho. Sua frase e suas chaves nunca são enviadas para nós.
Criar carteira nova
Já tenho uma carteira
Versão de teste
Você pode receber e ver moedas. O envio será aberto quando a rede voltar a funcionar. Não traga valores altos para cá ainda.
Anote estas 12 palavras
Escreva-as em papel, nesta ordem. Quem tiver estas palavras pode levar suas moedas. Se você perdê-las, ninguém consegue recuperar a carteira.
Já anotei
Cancelar
Uma das palavras não confere com o seu papel. Verifique e tente de novo.
Confira suas palavras
Palavra número {0}
Continuar
Começar de novo
Salvar carteira
Use pelo menos 10 caracteres.
As duas senhas são diferentes.
Bloqueie este aparelho
Esta senha protege a carteira apenas neste aparelho. Suas 12 palavras ou a chave privada ainda abrem a carteira em qualquer lugar.
Nova senha
Repita a senha
Isto não é uma chave privada HTMLCOIN.
Abrir com uma chave privada
Chave privada (WIF)
Usar 12 palavras
Estas palavras não são uma frase válida. Confira a grafia e a ordem.
Abra sua carteira antiga
Suas 12 palavras
Senha da carteira web antiga
Deixe vazio se suas palavras vieram da carteira do celular ou deste site. A antiga carteira web da HTMLCOIN misturava a senha com a frase; sem ela, abre-se outra carteira vazia.
Usar uma chave privada
Escolha seu endereço
A carteira web usava o primeiro endereço. A do celular podia usar qualquer um destes dez.
Os saldos não são definitivos até a cópia da rede terminar.
Voltar
Atualizar
Copiado
Selecione e copie manualmente
Copiar endereço
Seus ativos
Enviar
O envio será aberto quando a rede voltar a funcionar.
Receber
Backup e segurança
Mostrar meu backup
Remover deste aparelho
Senha
Garanta que ninguém veja sua tela. Nunca digite estas palavras em outro site nem as envie a ninguém.
Mostrar
Seu backup
Você também precisa da senha da carteira web antiga que digitou ao abrir esta carteira.
Endereço número {0} da lista.
Isto fecha sozinho depois de um minuto.
Ocultar
A carteira será apagada deste navegador. Você só poderá abri-la de novo com as 12 palavras ou a chave privada.
Remover
Confirme que você tem o backup.
Tenho meu backup em papel
Senha incorreta.
Demonstração da roleta
Você
Jogador {0}
Dez jogadores de teste, um vencedor.
Girar de graça
Girando…
O jogador {0} venceu esta rodada de teste.
Você venceu esta rodada de teste!
É só uma demonstração. Nenhuma moeda é paga ou ganha. As rodadas com HTMLCOIN não estão abertas.
Notícias da equipe
NOVO
Ainda não há notícias. As novidades sobre o reinício aparecerão aqui.
Seus chamados
Removido pela equipe
Nova resposta
Fechado
Aguardando a equipe
Respondido
Fale com a equipe
Nunca envie suas 12 palavras, chave privada ou senha.
A equipe nunca vai pedir isso.
Tema
Nó e mineração
Tokens
Outro
Assunto
Mensagem
Enviar chamado
Escreva um assunto e uma mensagem.
Sua mensagem contém uma frase de carteira ou chave privada. Remova-a. O suporte nunca precisa disso.
Abrir um chamado de outro aparelho
Código do chamado
Abrir chamado
Chamado enviado
Ele está salvo neste aparelho. Para ler a resposta em outro, guarde este código. Quem tiver o código pode ler o chamado.
Chamado {0}
Equipe HTMLCOIN
Visitante
Sua resposta
Enviar resposta
Esquecer neste aparelho
Algo deu errado. Tente de novo.
Tentativas demais. Espere e tente de novo.
Chamado não encontrado. Confira o código.
O nó está ocupado ou offline. Tente em breve.
Tokens HRC20
Contrato
Oferta total
Titulares
Transferências
Sem preço de mercado
Não temos preço de negociação para este token, por isso não mostramos valor de mercado.
Nosso nó ainda não chegou a este token.
`;var Da=`Accueil
Portefeuille
Roue
Actualités
Aide
Vos clés restent sur votre appareil. Nous ne pouvons ni les voir ni récupérer une phrase perdue.
Version de test. Les cryptomonnaies peuvent perdre de la valeur.
Chargement…
Réseau
Copie de la chaîne en cours
La chaîne est en pause
La chaîne fonctionne
Le nœud est hors ligne
sur {0} blocs
{0} % copiés. Dernier bloc ici : {1}. Nœuds connectés : {2}.
Nous ne pouvons pas joindre le nœud pour le moment.
Aucun nouveau bloc n'arrive, les paiements ne peuvent donc pas encore être confirmés.
Commencez ici
Ouvrez votre portefeuille et voyez vos avoirs.
Créez un portefeuille ou ouvrez l'ancien avec ses 12 mots.
Roue de la chance
Essayez la roue gratuitement. Aucune pièce n'est utilisée.
Vérifier une adresse
Adresse HTMLCOIN
Voir le solde
Ce n'est pas une adresse HTMLCOIN.
Pas définitif. Notre nœud a copié les blocs jusqu'au {0}, les pièces plus récentes ne sont donc pas encore comptées.
Solde au {0}, date du dernier bloc que nous avons.
Le nœud est hors ligne, ceci peut donc être ancien.
Impossible de charger les soldes de jetons.
Pas encore dépensable, issu du staking ou du minage : {0} HTML
Ouvrez cette page en https
Le portefeuille a besoin d'une connexion sécurisée avant de créer des clés.
Votre portefeuille HTMLCOIN
Le portefeuille est créé sur cet appareil. Votre phrase et vos clés ne nous sont jamais envoyées.
Créer un portefeuille
J'ai déjà un portefeuille
Version de test
Vous pouvez recevoir et voir des pièces. L'envoi ouvrira quand la chaîne fonctionnera à nouveau. N'apportez pas encore de grosses sommes ici.
Notez ces 12 mots
Écrivez-les sur papier, dans cet ordre. Toute personne qui a ces mots peut prendre vos pièces. Si vous les perdez, personne ne peut récupérer le portefeuille.
Je les ai notés
Annuler
Un des mots ne correspond pas à votre papier. Vérifiez et réessayez.
Vérifiez vos mots
Mot numéro {0}
Continuer
Recommencer
Enregistrer
Utilisez au moins 10 caractères.
Les deux mots de passe sont différents.
Verrouillez cet appareil
Ce mot de passe protège le portefeuille sur cet appareil seulement. Vos 12 mots ou votre clé privée l'ouvrent toujours n'importe où.
Nouveau mot de passe
Répétez le mot de passe
Ce n'est pas une clé privée HTMLCOIN.
Ouvrir avec une clé privée
Clé privée (WIF)
Utiliser 12 mots
Ces mots ne forment pas une phrase valide. Vérifiez l'orthographe et l'ordre.
Ouvrez votre ancien portefeuille
Vos 12 mots
Mot de passe de l'ancien portefeuille web
Laissez vide si vos mots viennent du portefeuille mobile ou de ce site. L'ancien portefeuille web HTMLCOIN mêlait son mot de passe à la phrase ; sans lui, un autre portefeuille vide s'ouvre.
Utiliser une clé privée
Choisissez votre adresse
Le portefeuille web utilisait la première adresse. Le portefeuille mobile pouvait utiliser l'une de ces dix.
Les soldes ne sont pas définitifs tant que la copie de la chaîne n'est pas finie.
Retour
Actualiser
Copié
Sélectionnez-la et copiez-la à la main
Copier l'adresse
Vos avoirs
Envoyer
L'envoi ouvrira quand la chaîne fonctionnera à nouveau.
Recevoir
Sauvegarde et sécurité
Afficher ma sauvegarde
Retirer de cet appareil
Mot de passe
Assurez-vous que personne ne voit votre écran. Ne tapez jamais ces mots sur un autre site et ne les envoyez à personne.
Afficher
Votre sauvegarde
Il vous faut aussi le mot de passe de l'ancien portefeuille web saisi en ouvrant ce portefeuille.
Adresse numéro {0} de la liste.
Ceci se ferme tout seul après une minute.
Masquer
Le portefeuille sera effacé de ce navigateur. Vous ne pourrez le rouvrir qu'avec vos 12 mots ou votre clé privée.
Retirer
Confirmez que vous avez votre sauvegarde.
J'ai ma sauvegarde sur papier
Mot de passe incorrect.
Démo de la roue
Vous
Joueur {0}
Dix joueurs de démonstration, un gagnant.
Tourner gratuitement
La roue tourne…
Le joueur {0} gagne cette manche de démonstration.
Vous gagnez cette manche de démonstration !
Ce n'est qu'une démo. Aucune pièce n'est payée ni gagnée. Les manches avec HTMLCOIN ne sont pas ouvertes.
Actualités de l'équipe
NOUVEAU
Pas encore d'actualités. Les nouvelles de la relance paraîtront ici.
Vos tickets
Supprimé par l'équipe
Nouvelle réponse
Fermé
En attente de l'équipe
Répondu
Contacter l'équipe
N'envoyez jamais vos 12 mots, votre clé privée ou votre mot de passe.
L'équipe ne vous les demandera jamais.
Sujet
Nœud et minage
Jetons
Autre
Objet
Message
Envoyer le ticket
Écrivez un objet et un message.
Votre message contient une phrase de portefeuille ou une clé privée. Retirez-la. L'aide n'en a jamais besoin.
Ouvrir un ticket d'un autre appareil
Code du ticket
Ouvrir le ticket
Ticket envoyé
Il est enregistré sur cet appareil. Pour lire la réponse ailleurs, gardez ce code. Toute personne qui a le code peut lire le ticket.
Ticket {0}
Équipe HTMLCOIN
Visiteur
Votre réponse
Envoyer la réponse
Oublier sur cet appareil
Une erreur est survenue. Réessayez.
Trop de tentatives. Attendez puis réessayez.
Ticket introuvable. Vérifiez le code.
Le nœud est occupé ou hors ligne. Réessayez bientôt.
Jetons HRC20
Contrat
Offre totale
Détenteurs
Transferts
Pas de prix de marché
Nous n'avons pas de prix d'échange pour ce jeton, aucune valeur de marché n'est donc affichée.
Notre nœud n'a pas encore atteint ce jeton.
`;var qa=`Start
Wallet
Glücksrad
Neuigkeiten
Hilfe
Deine Schlüssel bleiben auf deinem Gerät. Wir können sie nicht sehen und verlorene Wörter nicht wiederherstellen.
Testversion. Kryptowährungen können an Wert verlieren.
Lädt…
Netzwerk
Chain wird kopiert
Chain pausiert
Chain läuft
Node ist offline
von {0} Blöcken
{0} % kopiert. Neuester Block hier: {1}. Verbundene Nodes: {2}.
Der Node ist gerade nicht erreichbar.
Es kommen keine neuen Blöcke, deshalb können Zahlungen noch nicht bestätigt werden.
Hier starten
Öffne deine Wallet und sieh dein Guthaben.
Erstelle eine Wallet oder öffne deine alte mit ihren 12 Wörtern.
Glücksrad
Probiere das Rad kostenlos aus. Es werden keine Coins verwendet.
Beliebige Adresse prüfen
HTMLCOIN-Adresse
Guthaben prüfen
Das ist keine HTMLCOIN-Adresse.
Nicht endgültig. Unser Node hat die Blöcke bis zum {0} kopiert, neuere Coins sind noch nicht gezählt.
Guthaben am {0}, dem Datum unseres neuesten Blocks.
Der Node ist offline, diese Angabe kann alt sein.
Token-Guthaben konnten nicht geladen werden.
Noch nicht ausgebbar, aus Staking oder Mining: {0} HTML
Öffne diese Seite mit https
Die Wallet braucht eine sichere Verbindung, bevor sie Schlüssel erstellen kann.
Deine HTMLCOIN-Wallet
Die Wallet entsteht auf diesem Gerät. Deine Wörter und Schlüssel werden nie an uns gesendet.
Neue Wallet erstellen
Ich habe schon eine Wallet
Testversion
Du kannst Coins empfangen und ansehen. Das Senden öffnet, wenn die Chain wieder läuft. Bringe noch keine großen Beträge hierher.
Schreibe diese 12 Wörter auf
Schreibe sie in dieser Reihenfolge auf Papier. Wer diese Wörter hat, kann deine Coins nehmen. Gehen sie verloren, kann niemand die Wallet zurückholen.
Ich habe sie notiert
Abbrechen
Eines der Wörter stimmt nicht mit deinem Zettel überein. Prüfe es und versuche es erneut.
Prüfe deine Wörter
Wort Nummer {0}
Weiter
Neu beginnen
Wallet speichern
Verwende mindestens 10 Zeichen.
Die beiden Passwörter sind verschieden.
Dieses Gerät sperren
Dieses Passwort schützt die Wallet nur auf diesem Gerät. Deine 12 Wörter oder dein privater Schlüssel öffnen sie weiterhin überall.
Neues Passwort
Passwort wiederholen
Das ist kein privater HTMLCOIN-Schlüssel.
Mit privatem Schlüssel öffnen
Privater Schlüssel (WIF)
12 Wörter verwenden
Diese Wörter sind nicht gültig. Prüfe Schreibweise und Reihenfolge.
Alte Wallet öffnen
Deine 12 Wörter
Passwort der alten Web-Wallet
Lass das leer, wenn deine Wörter aus der mobilen Wallet oder von dieser Seite stammen. Die alte HTMLCOIN-Web-Wallet mischte ihr Passwort in die Wörter; ohne es öffnet sich eine andere, leere Wallet.
Privaten Schlüssel verwenden
Wähle deine Adresse
Die Web-Wallet nutzte die erste Adresse. Die mobile Wallet konnte jede dieser zehn nutzen.
Guthaben sind erst endgültig, wenn die Chain fertig kopiert ist.
Zurück
Aktualisieren
Kopiert
Bitte von Hand markieren und kopieren
Adresse kopieren
Dein Guthaben
Senden
Das Senden öffnet, wenn die Chain wieder läuft.
Empfangen
Backup und Sicherheit
Mein Backup zeigen
Von diesem Gerät entfernen
Passwort
Achte darauf, dass niemand deinen Bildschirm sieht. Gib diese Wörter nie auf einer anderen Website ein und sende sie niemandem.
Zeigen
Dein Backup
Du brauchst außerdem das Passwort der alten Web-Wallet, das du beim Öffnen dieser Wallet eingegeben hast.
Adresse Nummer {0} in der Liste.
Das schließt sich nach einer Minute von selbst.
Ausblenden
Die Wallet wird aus diesem Browser gelöscht. Du kannst sie nur mit deinen 12 Wörtern oder deinem privaten Schlüssel wieder öffnen.
Entfernen
Bitte bestätige, dass du dein Backup hast.
Ich habe mein Backup auf Papier
Falsches Passwort.
Glücksrad-Demo
Du
Spieler {0}
Zehn Demo-Spieler, ein Gewinner.
Kostenlos drehen
Dreht sich…
Spieler {0} gewinnt diese Demo-Runde.
Du gewinnst diese Demo-Runde!
Das ist nur eine Demo. Es werden keine Coins gezahlt oder gewonnen. Runden mit HTMLCOIN sind nicht offen.
Neuigkeiten vom Team
NEU
Noch keine Neuigkeiten. Meldungen zum Neustart erscheinen hier.
Deine Tickets
Vom Team entfernt
Neue Antwort
Geschlossen
Wartet auf das Team
Beantwortet
Frag das Team
Sende niemals deine 12 Wörter, deinen privaten Schlüssel oder dein Passwort.
Das Team wird nie danach fragen.
Thema
Node und Mining
Token
Sonstiges
Betreff
Nachricht
Ticket senden
Schreibe einen Betreff und eine Nachricht.
Deine Nachricht enthält Wallet-Wörter oder einen privaten Schlüssel. Entferne sie. Der Support braucht sie nie.
Ticket von einem anderen Gerät öffnen
Ticket-Code
Ticket öffnen
Ticket gesendet
Es ist auf diesem Gerät gespeichert. Um die Antwort auf einem anderen Gerät zu lesen, bewahre diesen Code auf. Wer den Code hat, kann das Ticket lesen.
Ticket {0}
HTMLCOIN-Team
Besucher
Deine Antwort
Antwort senden
Auf diesem Gerät vergessen
Etwas ist schiefgelaufen. Bitte versuche es erneut.
Zu viele Versuche. Warte kurz und versuche es erneut.
Ticket nicht gefunden. Prüfe den Code.
Der Node ist ausgelastet oder offline. Versuche es bald erneut.
HRC20-Token
Vertrag
Gesamtmenge
Inhaber
Übertragungen
Kein Marktpreis
Wir haben keinen Handelspreis für diesen Token und zeigen deshalb keinen Marktwert.
Unser Node hat diesen Token noch nicht erreicht.
`;var Ua=`Start
Wallet
Rad
Nieuws
Hulp
Je sleutels blijven op je apparaat. Wij kunnen ze niet zien en verloren woorden niet terughalen.
Testversie. Crypto kan in waarde dalen.
Laden…
Netwerk
Keten wordt gekopieerd
Keten staat stil
Keten draait
Node is offline
van {0} blokken
{0}% gekopieerd. Nieuwste blok hier: {1}. Verbonden nodes: {2}.
We kunnen de node nu niet bereiken.
Er komen geen nieuwe blokken, dus betalingen kunnen nog niet worden bevestigd.
Begin hier
Open je wallet en bekijk je tegoeden.
Maak een wallet of open je oude met de 12 woorden.
Geluksrad
Probeer het rad gratis. Er worden geen munten gebruikt.
Een adres controleren
HTMLCOIN-adres
Saldo bekijken
Dit is geen HTMLCOIN-adres.
Niet definitief. Onze node heeft blokken gekopieerd tot {0}, dus nieuwere munten tellen nog niet mee.
Saldo op {0}, de datum van ons nieuwste blok.
De node is offline, dus dit kan verouderd zijn.
De tokensaldo's konden niet worden geladen.
Nog niet uit te geven, van staken of minen: {0} HTML
Open deze pagina met https
De wallet heeft een veilige verbinding nodig voordat er sleutels worden gemaakt.
Je HTMLCOIN-wallet
De wallet wordt op dit apparaat gemaakt. Je woorden en sleutels worden nooit naar ons gestuurd.
Nieuwe wallet maken
Ik heb al een wallet
Testversie
Je kunt munten ontvangen en bekijken. Verzenden gaat open als de keten weer draait. Breng hier nog geen grote bedragen naartoe.
Schrijf deze 12 woorden op
Schrijf ze in deze volgorde op papier. Wie deze woorden heeft, kan je munten nemen. Raak je ze kwijt, dan kan niemand de wallet terughalen.
Ik heb ze opgeschreven
Annuleren
Een van de woorden klopt niet met je papier. Controleer het en probeer opnieuw.
Controleer je woorden
Woord nummer {0}
Doorgaan
Opnieuw beginnen
Wallet opslaan
Gebruik minstens 10 tekens.
De twee wachtwoorden zijn verschillend.
Vergrendel dit apparaat
Dit wachtwoord beschermt de wallet alleen op dit apparaat. Je 12 woorden of privésleutel openen de wallet nog steeds overal.
Nieuw wachtwoord
Herhaal het wachtwoord
Dit is geen HTMLCOIN-privésleutel.
Openen met een privésleutel
Privésleutel (WIF)
12 woorden gebruiken
Deze woorden zijn niet geldig. Controleer de spelling en de volgorde.
Open je oude wallet
Je 12 woorden
Wachtwoord van de oude webwallet
Laat dit leeg als je woorden uit de mobiele wallet of van deze site komen. De oude HTMLCOIN-webwallet mengde het wachtwoord met de woorden; zonder dat wachtwoord opent een andere, lege wallet.
Een privésleutel gebruiken
Kies je adres
De webwallet gebruikte het eerste adres. De mobiele wallet kon elk van deze tien gebruiken.
Saldo's zijn pas definitief als de keten volledig is gekopieerd.
Terug
Vernieuwen
Gekopieerd
Selecteer en kopieer het zelf
Adres kopiëren
Je tegoeden
Verzenden
Verzenden gaat open als de keten weer draait.
Ontvangen
Back-up en veiligheid
Mijn back-up tonen
Van dit apparaat verwijderen
Wachtwoord
Zorg dat niemand je scherm ziet. Typ deze woorden nooit op een andere website en stuur ze naar niemand.
Tonen
Je back-up
Je hebt ook het wachtwoord van de oude webwallet nodig dat je intypte toen je deze wallet opende.
Adres nummer {0} in de lijst.
Dit sluit vanzelf na één minuut.
Verbergen
De wallet wordt uit deze browser gewist. Je kunt hem alleen weer openen met je 12 woorden of privésleutel.
Verwijderen
Bevestig dat je een back-up hebt.
Ik heb mijn back-up op papier
Verkeerd wachtwoord.
Demo van het geluksrad
Jij
Speler {0}
Tien demospelers, één winnaar.
Gratis draaien
Draait…
Speler {0} wint deze demoronde.
Jij wint deze demoronde!
Dit is alleen een demo. Er worden geen munten betaald of gewonnen. Rondes met HTMLCOIN zijn niet open.
Nieuws van het team
NIEUW
Nog geen nieuws. Berichten over de herstart verschijnen hier.
Je tickets
Verwijderd door het team
Nieuw antwoord
Gesloten
Wacht op het team
Beantwoord
Vraag het team
Stuur nooit je 12 woorden, privésleutel of wachtwoord.
Het team zal er nooit om vragen.
Onderwerp
Node en minen
Tokens
Anders
Titel
Bericht
Ticket versturen
Schrijf een titel en een bericht.
Je bericht bevat walletwoorden of een privésleutel. Verwijder die. De hulpdienst heeft ze nooit nodig.
Een ticket van een ander apparaat openen
Ticketcode
Ticket openen
Ticket verstuurd
Het is op dit apparaat opgeslagen. Bewaar deze code om het antwoord op een ander apparaat te lezen. Iedereen met de code kan het ticket lezen.
Ticket {0}
HTMLCOIN-team
Bezoeker
Je antwoord
Antwoord versturen
Vergeten op dit apparaat
Er ging iets mis. Probeer het opnieuw.
Te veel pogingen. Wacht even en probeer het opnieuw.
Ticket niet gevonden. Controleer de code.
De node is bezet of offline. Probeer het straks opnieuw.
HRC20-tokens
Contract
Totale voorraad
Houders
Overdrachten
Geen marktprijs
We hebben geen handelsprijs voor deze token en tonen daarom geen marktwaarde.
Onze node heeft deze token nog niet bereikt.
`;var Pa=`Главная
Кошелёк
Колесо
Новости
Помощь
Ключи остаются на вашем устройстве. Мы их не видим и не можем восстановить утерянную фразу.
Тестовая версия. Криптовалюта может терять в цене.
Загрузка…
Сеть
Копируем блокчейн
Сеть остановлена
Сеть работает
Узел недоступен
из {0} блоков
Скопировано {0}%. Последний блок здесь: {1}. Подключённых узлов: {2}.
Сейчас узел недоступен.
Новые блоки не поступают, поэтому платежи пока нельзя подтвердить.
Начните здесь
Откройте кошелёк и посмотрите свои активы.
Создайте кошелёк или откройте старый по 12 словам.
Колесо удачи
Попробуйте колесо бесплатно. Монеты не используются.
Проверить любой адрес
Адрес HTMLCOIN
Проверить баланс
Это не адрес HTMLCOIN.
Данные не окончательные. Наш узел скопировал блоки до даты {0}, более новые монеты ещё не учтены.
Баланс на дату {0}, это дата нашего последнего блока.
Узел недоступен, данные могли устареть.
Не удалось загрузить балансы токенов.
Пока нельзя потратить, из стейкинга или майнинга: {0} HTML
Откройте эту страницу по https
Для создания ключей кошельку нужно защищённое соединение.
Ваш кошелёк HTMLCOIN
Кошелёк создаётся на этом устройстве. Ваша фраза и ключи никогда нам не отправляются.
Создать новый кошелёк
У меня уже есть кошелёк
Тестовая версия
Можно получать и просматривать монеты. Отправка откроется, когда сеть снова заработает. Пока не переводите сюда крупные суммы.
Запишите эти 12 слов
Запишите их на бумаге в этом порядке. Любой, у кого есть эти слова, может забрать ваши монеты. Если вы их потеряете, никто не вернёт кошелёк.
Я записал слова
Отмена
Одно из слов не совпадает с вашей записью. Проверьте и попробуйте снова.
Проверьте слова
Слово номер {0}
Продолжить
Начать заново
Сохранить кошелёк
Нужно не менее 10 символов.
Пароли не совпадают.
Защитите это устройство
Этот пароль защищает кошелёк только на этом устройстве. 12 слов или приватный ключ по-прежнему откроют кошелёк где угодно.
Новый пароль
Повторите пароль
Это не приватный ключ HTMLCOIN.
Открыть приватным ключом
Приватный ключ (WIF)
Использовать 12 слов
Эта фраза неверна. Проверьте написание и порядок слов.
Откройте старый кошелёк
Ваши 12 слов
Пароль старого веб-кошелька
Оставьте пустым, если слова из мобильного кошелька или с этого сайта. Старый веб-кошелёк HTMLCOIN добавлял свой пароль к фразе, поэтому без него откроется другой, пустой кошелёк.
Использовать приватный ключ
Выберите адрес
Веб-кошелёк использовал первый адрес. Мобильный мог использовать любой из этих десяти.
Балансы не окончательные, пока копирование сети не завершено.
Назад
Обновить
Скопировано
Выделите и скопируйте вручную
Копировать адрес
Ваши активы
Отправить
Отправка откроется, когда сеть снова заработает.
Получить
Резервная копия и защита
Показать резервную копию
Удалить с этого устройства
Пароль
Убедитесь, что никто не видит ваш экран. Никогда не вводите эти слова на другом сайте и никому их не отправляйте.
Показать
Ваша резервная копия
Вам также понадобится пароль старого веб-кошелька, который вы ввели при открытии этого кошелька.
Адрес номер {0} в списке.
Это окно само закроется через минуту.
Скрыть
Кошелёк будет удалён из этого браузера. Открыть его снова можно только по 12 словам или приватному ключу.
Удалить
Подтвердите, что у вас есть резервная копия.
Моя резервная копия записана на бумаге
Неверный пароль.
Демо колеса удачи
Вы
Игрок {0}
Десять демо-игроков, один победитель.
Крутить бесплатно
Крутится…
В этом демо-раунде победил игрок {0}.
Вы победили в этом демо-раунде!
Это только демо. Монеты не платятся и не выигрываются. Раунды с HTMLCOIN не открыты.
Новости команды
НОВОЕ
Новостей пока нет. Здесь появятся сообщения о перезапуске.
Ваши обращения
Удалено командой
Новый ответ
Закрыто
Ждёт ответа команды
Есть ответ
Спросить команду
Никогда не отправляйте 12 слов, приватный ключ или пароль.
Команда никогда их не попросит.
Раздел
Узел и майнинг
Токены
Другое
Тема
Сообщение
Отправить обращение
Напишите тему и сообщение.
В сообщении есть фраза кошелька или приватный ключ. Удалите их. Поддержке они никогда не нужны.
Открыть обращение с другого устройства
Код обращения
Открыть обращение
Обращение отправлено
Оно сохранено на этом устройстве. Чтобы прочитать ответ на другом, сохраните этот код. Любой, у кого есть код, может прочитать обращение.
Обращение {0}
Команда HTMLCOIN
Посетитель
Ваш ответ
Отправить ответ
Забыть на этом устройстве
Что-то пошло не так. Попробуйте снова.
Слишком много попыток. Подождите и попробуйте снова.
Обращение не найдено. Проверьте код.
Узел занят или недоступен. Попробуйте чуть позже.
Токены HRC20
Контракт
Общая эмиссия
Держатели
Переводы
Нет рыночной цены
У нас нет цены торгов для этого токена, поэтому рыночная стоимость не показана.
Наш узел ещё не дошёл до этого токена.
`;var Fa=`Ana sayfa
Cüzdan
Çark
Haberler
Destek
Anahtarların cihazında kalır. Onları göremeyiz ve kaybolan kelimeleri geri getiremeyiz.
Test sürümü. Kripto değer kaybedebilir.
Yükleniyor…
Ağ
Zincir kopyalanıyor
Zincir durdu
Zincir çalışıyor
Düğüm çevrimdışı
/ {0} blok
%{0} kopyalandı. Buradaki son blok: {1}. Bağlı düğüm: {2}.
Şu anda düğüme ulaşamıyoruz.
Yeni blok gelmiyor, bu yüzden ödemeler henüz onaylanamaz.
Buradan başla
Cüzdanını aç ve varlıklarını gör.
Cüzdan oluştur veya eskisini 12 kelimesiyle aç.
Şans çarkı
Çarkı ücretsiz dene. Coin kullanılmaz.
Bir adresi kontrol et
HTMLCOIN adresi
Bakiyeyi gör
Bu bir HTMLCOIN adresi değil.
Kesin değil. Düğümümüzün kopyaladığı son blokların tarihi {0}; daha yeni coinler henüz sayılmadı.
{0} tarihli bakiye; elimizdeki son blok bu.
Düğüm çevrimdışı, bu bilgi eski olabilir.
Token bakiyeleri yüklenemedi.
Staking veya madencilikten gelen, henüz harcanamayan: {0} HTML
Bu sayfayı https ile aç
Cüzdan anahtar oluşturmadan önce güvenli bağlantı ister.
HTMLCOIN cüzdanın
Cüzdan bu cihazda oluşturulur. Kelimelerin ve anahtarların bize asla gönderilmez.
Yeni cüzdan oluştur
Zaten cüzdanım var
Test sürümü
Coin alabilir ve görebilirsin. Gönderim, zincir yeniden çalışınca açılacak. Buraya henüz büyük miktar taşıma.
Bu 12 kelimeyi yaz
Bu sırayla kâğıda yaz. Bu kelimelere sahip olan herkes coinlerini alabilir. Kaybedersen cüzdanı kimse geri getiremez.
Yazdım
İptal
Kelimelerden biri kâğıdındakiyle uyuşmuyor. Kontrol edip yeniden dene.
Kelimelerini kontrol et
{0}. kelime
Devam
Baştan başla
Cüzdanı kaydet
En az 10 karakter kullan.
İki parola farklı.
Bu cihazı kilitle
Bu parola cüzdanı yalnızca bu cihazda korur. 12 kelimen veya özel anahtarın cüzdanı yine her yerde açar.
Yeni parola
Parolayı yinele
Bu bir HTMLCOIN özel anahtarı değil.
Özel anahtarla aç
Özel anahtar (WIF)
12 kelime kullan
Bu kelimeler geçerli değil. Yazımı ve sırayı kontrol et.
Eski cüzdanını aç
12 kelimen
Eski web cüzdanının parolası
Kelimelerin mobil cüzdandan veya bu siteden geldiyse boş bırak. Eski HTMLCOIN web cüzdanı parolasını kelimelere katıyordu; parola olmadan başka, boş bir cüzdan açılır.
Özel anahtar kullan
Adresini seç
Web cüzdanı ilk adresi kullanıyordu. Mobil cüzdan bu on adresten herhangi birini kullanabiliyordu.
Zincir kopyası bitene kadar bakiyeler kesin değildir.
Geri
Yenile
Kopyalandı
Seçip elle kopyala
Adresi kopyala
Varlıkların
Gönder
Gönderim, zincir yeniden çalışınca açılacak.
Al
Yedek ve güvenlik
Yedeğimi göster
Bu cihazdan kaldır
Parola
Ekranını kimsenin görmediğinden emin ol. Bu kelimeleri asla başka bir siteye yazma ve kimseye gönderme.
Göster
Yedeğin
Bu cüzdanı açarken yazdığın eski web cüzdanı parolasına da ihtiyacın var.
Listedeki {0}. adres.
Bu, bir dakika sonra kendiliğinden kapanır.
Gizle
Cüzdan bu tarayıcıdan silinecek. Onu yalnızca 12 kelimenle veya özel anahtarınla yeniden açabilirsin.
Kaldır
Yedeğin olduğunu onayla.
Yedeğim kâğıtta yazılı
Yanlış parola.
Şans çarkı demosu
Sen
Oyuncu {0}
On demo oyuncu, bir kazanan.
Ücretsiz çevir
Dönüyor…
Bu demo turunu Oyuncu {0} kazandı.
Bu demo turunu sen kazandın!
Bu yalnızca bir demo. Coin ödenmez ve kazanılmaz. HTMLCOIN'li turlar açık değil.
Ekipten haberler
YENİ
Henüz haber yok. Yeniden başlatma haberleri burada çıkacak.
Destek taleplerin
Ekip kaldırdı
Yeni yanıt
Kapalı
Ekibin yanıtı bekleniyor
Yanıtlandı
Ekibe sor
12 kelimeni, özel anahtarını veya parolanı asla gönderme.
Ekip bunları asla istemez.
Konu
Düğüm ve madencilik
Tokenlar
Diğer
Başlık
Mesaj
Talebi gönder
Bir başlık ve mesaj yaz.
Mesajında cüzdan kelimeleri veya özel anahtar var. Onu çıkar. Destek ekibinin buna asla ihtiyacı olmaz.
Başka cihazdaki talebi aç
Talep kodu
Talebi aç
Talep gönderildi
Bu cihaza kaydedildi. Yanıtı başka cihazda okumak için bu kodu sakla. Koda sahip olan herkes talebi okuyabilir.
Talep {0}
HTMLCOIN ekibi
Ziyaretçi
Yanıtın
Yanıtı gönder
Bu cihazda unut
Bir sorun oluştu. Yeniden dene.
Çok fazla deneme oldu. Bekleyip yeniden dene.
Talep bulunamadı. Kodu kontrol et.
Düğüm meşgul veya çevrimdışı. Biraz sonra dene.
HRC20 tokenları
Sözleşme
Toplam arz
Sahipler
Transferler
Piyasa fiyatı yok
Bu token için işlem fiyatımız yok, bu yüzden piyasa değeri gösterilmiyor.
Düğümümüz henüz bu tokena ulaşmadı.
`;var Va=`Beranda
Dompet
Roda
Berita
Bantuan
Kunci Anda tetap di perangkat Anda. Kami tidak bisa melihatnya dan tidak bisa memulihkan kata yang hilang.
Versi uji coba. Nilai kripto bisa turun.
Memuat…
Jaringan
Menyalin rantai
Rantai berhenti
Rantai berjalan
Node sedang offline
dari {0} blok
{0}% tersalin. Blok terbaru di sini: {1}. Node terhubung: {2}.
Kami tidak dapat menjangkau node sekarang.
Tidak ada blok baru yang masuk, jadi pembayaran belum bisa dikonfirmasi.
Mulai di sini
Buka dompet dan lihat aset Anda.
Buat dompet, atau buka yang lama dengan 12 katanya.
Roda keberuntungan
Coba rodanya gratis. Tidak ada koin yang dipakai.
Periksa alamat apa pun
Alamat HTMLCOIN
Lihat saldo
Ini bukan alamat HTMLCOIN.
Belum final. Node kami telah menyalin blok sampai {0}, jadi koin yang lebih baru belum dihitung.
Saldo pada {0}, tanggal blok terbaru yang kami punya.
Node sedang offline, jadi ini mungkin sudah lama.
Saldo token tidak dapat dimuat.
Belum bisa dibelanjakan, dari staking atau mining: {0} HTML
Buka halaman ini dengan https
Dompet memerlukan koneksi aman sebelum membuat kunci.
Dompet HTMLCOIN Anda
Dompet dibuat di perangkat ini. Kata dan kunci Anda tidak pernah dikirim kepada kami.
Buat dompet baru
Saya sudah punya dompet
Versi uji coba
Anda bisa menerima dan melihat koin. Pengiriman dibuka setelah rantai berjalan lagi. Jangan pindahkan jumlah besar ke sini dulu.
Catat 12 kata ini
Tulis di kertas sesuai urutan ini. Siapa pun yang punya kata ini bisa mengambil koin Anda. Jika hilang, tidak ada yang bisa mengembalikan dompet.
Sudah saya catat
Batal
Salah satu kata tidak cocok dengan catatan Anda. Periksa dan coba lagi.
Periksa kata Anda
Kata nomor {0}
Lanjutkan
Mulai lagi
Simpan dompet
Gunakan minimal 10 karakter.
Kedua kata sandi berbeda.
Kunci perangkat ini
Kata sandi ini melindungi dompet hanya di perangkat ini. 12 kata atau kunci pribadi Anda tetap bisa membuka dompet di mana saja.
Kata sandi baru
Ulangi kata sandi
Ini bukan kunci pribadi HTMLCOIN.
Buka dengan kunci pribadi
Kunci pribadi (WIF)
Gunakan 12 kata
Kata-kata ini tidak valid. Periksa ejaan dan urutannya.
Buka dompet lama Anda
12 kata Anda
Kata sandi dompet web lama
Kosongkan jika kata Anda berasal dari dompet ponsel atau situs ini. Dompet web HTMLCOIN lama mencampurkan kata sandinya ke dalam kata-kata itu; tanpanya, dompet lain yang kosong akan terbuka.
Gunakan kunci pribadi
Pilih alamat Anda
Dompet web memakai alamat pertama. Dompet ponsel bisa memakai salah satu dari sepuluh ini.
Saldo belum final sampai penyalinan rantai selesai.
Kembali
Segarkan
Tersalin
Pilih dan salin sendiri
Salin alamat
Aset Anda
Kirim
Pengiriman dibuka setelah rantai berjalan lagi.
Terima
Cadangan dan keamanan
Tampilkan cadangan saya
Hapus dari perangkat ini
Kata sandi
Pastikan tidak ada yang melihat layar Anda. Jangan pernah mengetik kata ini di situs lain atau mengirimnya kepada siapa pun.
Tampilkan
Cadangan Anda
Anda juga memerlukan kata sandi dompet web lama yang Anda ketik saat membuka dompet ini.
Alamat nomor {0} dalam daftar.
Ini tertutup sendiri setelah satu menit.
Sembunyikan
Dompet akan dihapus dari peramban ini. Anda hanya bisa membukanya lagi dengan 12 kata atau kunci pribadi.
Hapus
Pastikan Anda sudah punya cadangan.
Cadangan saya ada di kertas
Kata sandi salah.
Demo roda keberuntungan
Anda
Pemain {0}
Sepuluh pemain demo, satu pemenang.
Putar gratis
Berputar…
Pemain {0} memenangkan putaran demo ini.
Anda memenangkan putaran demo ini!
Ini hanya demo. Tidak ada koin yang dibayar atau dimenangkan. Putaran dengan HTMLCOIN belum dibuka.
Berita dari tim
BARU
Belum ada berita. Kabar tentang menjalankan kembali rantai akan muncul di sini.
Tiket Anda
Dihapus oleh tim
Balasan baru
Ditutup
Menunggu tim
Sudah dijawab
Tanya tim
Jangan pernah mengirim 12 kata, kunci pribadi, atau kata sandi Anda.
Tim tidak akan pernah memintanya.
Topik
Node dan mining
Token
Lainnya
Judul
Pesan
Kirim tiket
Tulis judul dan pesan.
Pesan Anda berisi kata dompet atau kunci pribadi. Hapus dulu. Tim bantuan tidak pernah memerlukannya.
Buka tiket dari perangkat lain
Kode tiket
Buka tiket
Tiket terkirim
Tiket disimpan di perangkat ini. Untuk membaca jawaban di perangkat lain, simpan kode ini. Siapa pun yang punya kode bisa membaca tiket.
Tiket {0}
Tim HTMLCOIN
Pengunjung
Balasan Anda
Kirim balasan
Lupakan di perangkat ini
Terjadi kesalahan. Coba lagi.
Terlalu banyak percobaan. Tunggu lalu coba lagi.
Tiket tidak ditemukan. Periksa kodenya.
Node sibuk atau offline. Coba lagi sebentar.
Token HRC20
Kontrak
Total pasokan
Pemegang
Transfer
Tidak ada harga pasar
Kami tidak punya harga perdagangan untuk token ini, jadi nilai pasar tidak ditampilkan.
Node kami belum mencapai token ini.
`;var Ka=`Trang chủ
Ví
Vòng quay
Tin tức
Hỗ trợ
Khóa của bạn ở lại trên thiết bị của bạn. Chúng tôi không thấy được và không thể khôi phục cụm từ đã mất.
Bản thử nghiệm. Tiền mã hóa có thể mất giá.
Đang tải…
Mạng lưới
Đang sao chép chuỗi
Chuỗi đang tạm dừng
Chuỗi đang chạy
Nút đang ngoại tuyến
trên {0} khối
Đã sao chép {0}%. Khối mới nhất ở đây: {1}. Số nút kết nối: {2}.
Hiện không thể kết nối tới nút.
Không có khối mới nên chưa thể xác nhận thanh toán.
Bắt đầu tại đây
Mở ví và xem tài sản của bạn.
Tạo ví, hoặc mở ví cũ bằng 12 từ.
Vòng quay may mắn
Thử vòng quay miễn phí. Không dùng coin.
Kiểm tra địa chỉ bất kỳ
Địa chỉ HTMLCOIN
Xem số dư
Đây không phải địa chỉ HTMLCOIN.
Chưa phải con số cuối. Nút của chúng tôi đã sao chép khối đến {0}, nên coin mới hơn chưa được tính.
Số dư vào {0}, ngày của khối mới nhất chúng tôi có.
Nút đang ngoại tuyến nên thông tin này có thể đã cũ.
Không tải được số dư token.
Chưa tiêu được, từ staking hoặc đào: {0} HTML
Hãy mở trang này bằng https
Ví cần kết nối an toàn trước khi tạo khóa.
Ví HTMLCOIN của bạn
Ví được tạo trên thiết bị này. Cụm từ và khóa của bạn không bao giờ được gửi cho chúng tôi.
Tạo ví mới
Tôi đã có ví
Bản thử nghiệm
Bạn có thể nhận và xem coin. Chức năng gửi mở khi chuỗi chạy trở lại. Chưa nên chuyển số tiền lớn vào đây.
Hãy ghi lại 12 từ này
Viết ra giấy theo đúng thứ tự. Ai có những từ này đều có thể lấy coin của bạn. Nếu bạn làm mất, không ai khôi phục được ví.
Tôi đã ghi lại
Hủy
Có một từ không khớp với tờ giấy của bạn. Hãy kiểm tra và thử lại.
Kiểm tra các từ của bạn
Từ số {0}
Tiếp tục
Làm lại từ đầu
Lưu ví
Dùng ít nhất 10 ký tự.
Hai mật khẩu khác nhau.
Khóa thiết bị này
Mật khẩu này chỉ bảo vệ ví trên thiết bị này. 12 từ hoặc khóa riêng của bạn vẫn mở được ví ở bất cứ đâu.
Mật khẩu mới
Nhập lại mật khẩu
Đây không phải khóa riêng HTMLCOIN.
Mở bằng khóa riêng
Khóa riêng (WIF)
Dùng 12 từ
Các từ này không hợp lệ. Hãy kiểm tra chính tả và thứ tự.
Mở ví cũ của bạn
12 từ của bạn
Mật khẩu ví web cũ
Để trống nếu các từ đến từ ví di động hoặc trang này. Ví web HTMLCOIN cũ trộn mật khẩu vào cụm từ, nên thiếu mật khẩu thì một ví khác, trống sẽ mở ra.
Dùng khóa riêng
Chọn địa chỉ của bạn
Ví web dùng địa chỉ đầu tiên. Ví di động có thể dùng bất kỳ địa chỉ nào trong mười địa chỉ này.
Số dư chưa phải con số cuối cho đến khi sao chép xong chuỗi.
Quay lại
Làm mới
Đã sao chép
Hãy chọn và tự sao chép
Sao chép địa chỉ
Tài sản của bạn
Gửi
Chức năng gửi mở khi chuỗi chạy trở lại.
Nhận
Sao lưu và an toàn
Hiện bản sao lưu
Xóa khỏi thiết bị này
Mật khẩu
Hãy chắc rằng không ai nhìn thấy màn hình của bạn. Đừng bao giờ nhập các từ này ở trang khác hoặc gửi cho ai.
Hiện
Bản sao lưu của bạn
Bạn cũng cần mật khẩu ví web cũ đã nhập khi mở ví này.
Địa chỉ số {0} trong danh sách.
Mục này tự đóng sau một phút.
Ẩn
Ví sẽ bị xóa khỏi trình duyệt này. Bạn chỉ có thể mở lại bằng 12 từ hoặc khóa riêng.
Xóa
Hãy xác nhận rằng bạn có bản sao lưu.
Tôi đã có bản sao lưu trên giấy
Sai mật khẩu.
Bản thử vòng quay may mắn
Bạn
Người chơi {0}
Mười người chơi thử, một người thắng.
Quay miễn phí
Đang quay…
Người chơi {0} thắng lượt thử này.
Bạn thắng lượt thử này!
Đây chỉ là bản thử. Không trả hay thắng coin nào. Các lượt dùng HTMLCOIN chưa mở.
Tin từ đội ngũ
MỚI
Chưa có tin. Thông tin về việc khởi động lại sẽ xuất hiện ở đây.
Yêu cầu của bạn
Đội ngũ đã xóa
Trả lời mới
Đã đóng
Đang chờ đội ngũ
Đã trả lời
Hỏi đội ngũ
Đừng bao giờ gửi 12 từ, khóa riêng hoặc mật khẩu của bạn.
Đội ngũ sẽ không bao giờ hỏi những thứ này.
Chủ đề
Nút và đào
Token
Khác
Tiêu đề
Tin nhắn
Gửi yêu cầu
Hãy viết tiêu đề và tin nhắn.
Tin nhắn có cụm từ ví hoặc khóa riêng. Hãy xóa đi. Bộ phận hỗ trợ không bao giờ cần thông tin này.
Mở yêu cầu từ thiết bị khác
Mã yêu cầu
Mở yêu cầu
Đã gửi yêu cầu
Yêu cầu được lưu trên thiết bị này. Để đọc trả lời trên thiết bị khác, hãy giữ mã này. Ai có mã đều đọc được yêu cầu.
Yêu cầu {0}
Đội ngũ HTMLCOIN
Khách
Trả lời của bạn
Gửi trả lời
Quên trên thiết bị này
Đã xảy ra lỗi. Hãy thử lại.
Quá nhiều lần thử. Hãy đợi rồi thử lại.
Không tìm thấy yêu cầu. Hãy kiểm tra mã.
Nút đang bận hoặc ngoại tuyến. Hãy thử lại sau.
Token HRC20
Hợp đồng
Tổng cung
Người nắm giữ
Lượt chuyển
Không có giá thị trường
Chúng tôi không có giá giao dịch cho token này nên không hiển thị giá trị thị trường.
Nút của chúng tôi chưa tới token này.
`;var Ya=`홈
지갑
룰렛
소식
지원
키는 내 기기에만 있습니다. 저희는 볼 수 없으며 잃어버린 단어를 복구할 수 없습니다.
시험 버전입니다. 암호화폐는 가치가 떨어질 수 있습니다.
불러오는 중…
네트워크
체인 복사 중
체인이 멈춰 있음
체인 작동 중
노드 오프라인
전체 {0}블록 중
{0}% 복사됨. 최신 블록: {1}. 연결된 노드: {2}.
지금은 노드에 연결할 수 없습니다.
새 블록이 없어 아직 결제를 확인할 수 없습니다.
여기서 시작하세요
지갑을 열고 자산을 확인하세요.
지갑을 만들거나 12개 단어로 예전 지갑을 여세요.
행운의 룰렛
룰렛을 무료로 돌려 보세요. 코인은 쓰지 않습니다.
주소 확인
HTMLCOIN 주소
잔액 확인
HTMLCOIN 주소가 아닙니다.
최종 금액이 아닙니다. 노드가 {0}까지의 블록을 복사했으며 이후 코인은 아직 포함되지 않았습니다.
{0} 기준 잔액이며, 저희가 가진 최신 블록의 날짜입니다.
노드가 오프라인이라 오래된 정보일 수 있습니다.
토큰 잔액을 불러올 수 없습니다.
스테이킹이나 채굴로 받아 아직 쓸 수 없는 금액: {0} HTML
https로 이 페이지를 여세요
키를 만들려면 안전한 연결이 필요합니다.
내 HTMLCOIN 지갑
지갑은 이 기기에서 만들어집니다. 단어와 키는 저희에게 전송되지 않습니다.
새 지갑 만들기
이미 지갑이 있습니다
시험 버전
코인을 받고 볼 수 있습니다. 전송은 체인이 다시 작동하면 열립니다. 아직 큰 금액을 옮기지 마세요.
이 12개 단어를 적으세요
이 순서대로 종이에 적으세요. 이 단어를 가진 사람은 누구나 코인을 가져갈 수 있습니다. 잃어버리면 아무도 지갑을 되찾아 줄 수 없습니다.
적었습니다
취소
단어 하나가 적은 내용과 다릅니다. 확인하고 다시 시도하세요.
단어를 확인하세요
{0}번째 단어
계속
다시 시작
지갑 저장
10자 이상 입력하세요.
두 비밀번호가 다릅니다.
이 기기 잠그기
이 비밀번호는 이 기기의 지갑만 보호합니다. 12개 단어나 개인 키가 있으면 어디서든 지갑을 열 수 있습니다.
새 비밀번호
비밀번호 다시 입력
HTMLCOIN 개인 키가 아닙니다.
개인 키로 열기
개인 키(WIF)
12개 단어 사용
올바른 단어가 아닙니다. 철자와 순서를 확인하세요.
예전 지갑 열기
12개 단어
예전 웹 지갑 비밀번호
모바일 지갑이나 이 사이트에서 받은 단어라면 비워 두세요. 예전 HTMLCOIN 웹 지갑은 비밀번호를 단어에 섞어 사용했으므로, 비밀번호가 없으면 다른 빈 지갑이 열립니다.
개인 키 사용
주소 선택
웹 지갑은 첫 번째 주소를 썼습니다. 모바일 지갑은 이 열 개 중 어느 것이든 쓸 수 있었습니다.
체인 복사가 끝날 때까지 잔액은 최종이 아닙니다.
뒤로
새로 고침
복사됨
직접 선택해 복사하세요
주소 복사
내 자산
보내기
전송은 체인이 다시 작동하면 열립니다.
받기
백업과 안전
백업 보기
이 기기에서 제거
비밀번호
아무도 화면을 보지 않는지 확인하세요. 이 단어를 다른 웹사이트에 입력하거나 누구에게도 보내지 마세요.
보기
내 백업
이 지갑을 열 때 입력한 예전 웹 지갑 비밀번호도 필요합니다.
목록의 {0}번 주소입니다.
1분 뒤 자동으로 닫힙니다.
숨기기
이 브라우저에서 지갑이 삭제됩니다. 12개 단어나 개인 키로만 다시 열 수 있습니다.
제거
백업이 있는지 확인해 주세요.
백업을 종이에 적어 두었습니다
비밀번호가 틀렸습니다.
룰렛 데모
나
참가자 {0}
데모 참가자 열 명, 당첨자 한 명.
무료로 돌리기
돌아가는 중…
이번 데모는 참가자 {0}의 승리입니다.
이번 데모에서 이겼습니다!
데모일 뿐입니다. 코인을 내거나 따지 않습니다. HTMLCOIN을 쓰는 라운드는 열려 있지 않습니다.
팀 소식
새 글
아직 소식이 없습니다. 재가동 소식이 여기에 올라옵니다.
내 문의
팀이 삭제함
새 답변
닫힘
팀 답변 대기 중
답변 완료
팀에 문의하기
12개 단어, 개인 키, 비밀번호를 절대 보내지 마세요.
팀은 절대 요구하지 않습니다.
분야
노드와 채굴
토큰
기타
제목
메시지
문의 보내기
제목과 메시지를 쓰세요.
메시지에 지갑 단어나 개인 키가 있습니다. 지워 주세요. 지원팀에는 절대 필요하지 않습니다.
다른 기기의 문의 열기
문의 코드
문의 열기
문의를 보냈습니다
이 기기에 저장되었습니다. 다른 기기에서 답변을 보려면 이 코드를 보관하세요. 코드를 가진 사람은 누구나 문의를 읽을 수 있습니다.
문의 {0}
HTMLCOIN 팀
방문자
내 답글
답글 보내기
이 기기에서 지우기
문제가 생겼습니다. 다시 시도하세요.
시도가 너무 많습니다. 잠시 후 다시 시도하세요.
문의를 찾을 수 없습니다. 코드를 확인하세요.
노드가 바쁘거나 오프라인입니다. 잠시 후 시도하세요.
HRC20 토큰
계약
총 공급량
보유자
전송
시장 가격 없음
이 토큰의 거래 가격이 없어 시장 가치를 표시하지 않습니다.
노드가 아직 이 토큰에 도달하지 않았습니다.
`;var Ga=`ホーム
ウォレット
ルーレット
お知らせ
サポート
鍵はあなたの端末に残ります。私たちには見えず、失った単語を復元することもできません。
テスト版です。暗号資産は価値が下がることがあります。
読み込み中…
ネットワーク
チェーンをコピー中
チェーンは停止中
チェーンは稼働中
ノードはオフライン
全{0}ブロック中
{0}%コピー済み。ここでの最新ブロック：{1}。接続ノード：{2}。
現在ノードに接続できません。
新しいブロックが来ないため、支払いはまだ確認できません。
ここから始める
ウォレットを開いて資産を確認します。
ウォレットを作るか、12個の単語で以前のものを開きます。
ラッキールーレット
無料で試せます。コインは使いません。
アドレスを調べる
HTMLCOINアドレス
残高を見る
HTMLCOINのアドレスではありません。
確定ではありません。ノードは{0}までのブロックをコピー済みで、それより新しいコインはまだ含まれていません。
{0}時点の残高です。手元の最新ブロックの日付です。
ノードがオフラインのため、古い情報の可能性があります。
トークン残高を読み込めませんでした。
ステーキングやマイニングによる、まだ使えない分：{0} HTML
httpsでこのページを開いてください
鍵を作るには安全な接続が必要です。
あなたのHTMLCOINウォレット
ウォレットはこの端末で作られます。単語と鍵が私たちに送られることはありません。
新しいウォレットを作る
すでにウォレットがあります
テスト版
コインの受け取りと確認ができます。送金はチェーンが再び動いてから使えます。まだ大きな金額を移さないでください。
この12個の単語を書き留めてください
この順番で紙に書いてください。この単語を持つ人は誰でもコインを取り出せます。失うと、誰もウォレットを元に戻せません。
書き留めました
キャンセル
紙と合わない単語があります。確認してもう一度お試しください。
単語を確認
{0}番目の単語
続ける
最初からやり直す
ウォレットを保存
10文字以上にしてください。
2つのパスワードが違います。
この端末をロック
このパスワードが守るのは、この端末のウォレットだけです。12個の単語か秘密鍵があれば、どこでもウォレットを開けます。
新しいパスワード
パスワードをもう一度
HTMLCOINの秘密鍵ではありません。
秘密鍵で開く
秘密鍵（WIF）
12個の単語を使う
正しい単語ではありません。つづりと順番を確認してください。
以前のウォレットを開く
12個の単語
以前のウェブウォレットのパスワード
モバイルウォレットまたはこのサイトの単語なら空欄にしてください。以前のHTMLCOINウェブウォレットはパスワードを単語に組み合わせていたため、パスワードがないと別の空のウォレットが開きます。
秘密鍵を使う
アドレスを選ぶ
ウェブウォレットは最初のアドレスを使っていました。モバイルウォレットはこの10個のどれでも使えました。
チェーンのコピーが終わるまで残高は確定しません。
戻る
更新
コピーしました
手動で選んでコピーしてください
アドレスをコピー
あなたの資産
送る
送金はチェーンが再び動いてから使えます。
受け取る
バックアップと安全
バックアップを表示
この端末から削除
パスワード
誰にも画面を見られていないことを確認してください。この単語を他のサイトに入力したり、誰かに送ったりしないでください。
表示
あなたのバックアップ
このウォレットを開くときに入力した、以前のウェブウォレットのパスワードも必要です。
一覧の{0}番目のアドレスです。
1分後に自動で閉じます。
隠す
ウォレットはこのブラウザから消えます。再び開くには12個の単語か秘密鍵が必要です。
削除
バックアップがあることを確認してください。
バックアップを紙に書いてあります
パスワードが違います。
ルーレットのデモ
あなた
プレイヤー{0}
デモの参加者は10人、当たりは1人です。
無料で回す
回転中…
このデモはプレイヤー{0}の勝ちです。
このデモはあなたの勝ちです！
これはデモです。コインの支払いも獲得もありません。HTMLCOINを使う回は開いていません。
チームからのお知らせ
新着
まだお知らせはありません。再始動の情報はここに載ります。
あなたの問い合わせ
チームが削除しました
新しい返信
終了
チームの返信待ち
返信済み
チームに質問する
12個の単語、秘密鍵、パスワードは絶対に送らないでください。
チームがそれらを尋ねることはありません。
分類
ノードとマイニング
トークン
その他
件名
メッセージ
問い合わせを送る
件名とメッセージを書いてください。
メッセージにウォレットの単語か秘密鍵が含まれています。削除してください。サポートに必要になることはありません。
別の端末の問い合わせを開く
問い合わせコード
問い合わせを開く
問い合わせを送りました
この端末に保存しました。別の端末で返信を読むには、このコードを保管してください。コードを持つ人は誰でも内容を読めます。
問い合わせ {0}
HTMLCOINチーム
訪問者
あなたの返信
返信を送る
この端末から消す
問題が起きました。もう一度お試しください。
試行回数が多すぎます。しばらくしてからお試しください。
問い合わせが見つかりません。コードを確認してください。
ノードが混み合っているかオフラインです。後でお試しください。
HRC20トークン
コントラクト
総供給量
保有者
送付回数
市場価格なし
このトークンの取引価格がないため、時価は表示していません。
ノードはまだこのトークンに達していません。
`;var $a=`首页
钱包
转盘
消息
支持
密钥留在你的设备上。我们看不到，也无法找回丢失的助记词。
测试版。加密货币可能贬值。
加载中…
网络
正在复制区块链
区块链已暂停
区块链正在运行
节点离线
共 {0} 个区块
已复制 {0}%。此处最新区块：{1}。已连接节点：{2}。
目前无法连接节点。
没有新区块，因此付款暂时无法确认。
从这里开始
打开钱包，查看资产。
创建钱包，或用 12 个单词打开旧钱包。
幸运转盘
免费试玩转盘，不使用任何币。
查询任意地址
HTMLCOIN 地址
查看余额
这不是 HTMLCOIN 地址。
并非最终结果。我们的节点已复制到 {0} 的区块，更新的币尚未计入。
{0} 的余额，这是我们最新区块的日期。
节点离线，信息可能已过时。
无法加载代币余额。
来自质押或挖矿、尚不能花费：{0} HTML
请用 https 打开本页
钱包需要安全连接才能创建密钥。
你的 HTMLCOIN 钱包
钱包在本设备上创建。你的单词和密钥绝不会发送给我们。
创建新钱包
我已有钱包
测试版
你可以接收和查看币。区块链恢复运行后才开放转账。现在请不要转入大额资金。
请抄下这 12 个单词
按此顺序写在纸上。任何拿到这些单词的人都能取走你的币。如果丢失，没有人能恢复钱包。
我已抄好
取消
有一个单词与你纸上的不符。请检查后重试。
核对你的单词
第 {0} 个单词
继续
重新开始
保存钱包
请至少使用 10 个字符。
两次输入的密码不同。
锁定本设备
此密码只保护本设备上的钱包。你的 12 个单词或私钥仍可在任何地方打开钱包。
新密码
再次输入密码
这不是 HTMLCOIN 私钥。
用私钥打开
私钥（WIF）
使用 12 个单词
这些单词无效。请检查拼写和顺序。
打开旧钱包
你的 12 个单词
旧网页钱包密码
如果单词来自手机钱包或本网站，请留空。旧的 HTMLCOIN 网页钱包会把密码混入助记词，没有密码就会打开另一个空钱包。
使用私钥
选择你的地址
网页钱包使用第一个地址。手机钱包可能使用这十个中的任意一个。
区块链复制完成之前，余额不是最终结果。
返回
刷新
已复制
请手动选择并复制
复制地址
你的资产
发送
区块链恢复运行后才开放转账。
接收
备份与安全
显示我的备份
从本设备移除
密码
请确保没有人看到你的屏幕。切勿在其他网站输入这些单词，也不要发给任何人。
显示
你的备份
你还需要打开此钱包时输入的旧网页钱包密码。
列表中的第 {0} 个地址。
一分钟后自动关闭。
隐藏
钱包将从此浏览器中删除。只能用 12 个单词或私钥重新打开。
移除
请确认你有备份。
我的备份已写在纸上
密码错误。
幸运转盘演示
你
玩家 {0}
十名演示玩家，一名赢家。
免费转动
转动中…
本轮演示由玩家 {0} 获胜。
本轮演示你赢了！
这只是演示。不支付也不赢取任何币。使用 HTMLCOIN 的回合尚未开放。
团队消息
新
暂无消息。重启的最新情况会显示在这里。
你的工单
已被团队删除
新回复
已关闭
等待团队回复
已回复
向团队提问
切勿发送你的 12 个单词、私钥或密码。
团队绝不会索要这些信息。
类别
节点与挖矿
代币
其他
主题
内容
发送工单
请填写主题和内容。
内容中含有钱包单词或私钥。请删除。支持人员绝不需要它。
打开其他设备上的工单
工单代码
打开工单
工单已发送
工单已保存在本设备上。如需在其他设备查看回复，请保存此代码。任何拿到代码的人都能查看工单。
工单 {0}
HTMLCOIN 团队
访客
你的回复
发送回复
在本设备上忘记
出错了，请重试。
尝试次数过多，请稍后再试。
未找到工单，请检查代码。
节点繁忙或离线，请稍后再试。
HRC20 代币
合约
总供应量
持有人
转账次数
无市场价格
我们没有此代币的交易价格，因此不显示市值。
我们的节点尚未同步到此代币。
`;var Ms="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" ");var Za={en:Xe,tl:La,ur:Ma,hi:Sa,ar:Ra,fa:za,es:ja,pt:_a,fr:Da,de:qa,nl:Ua,ru:Pa,tr:Fa,id:Va,vi:Ka,ko:Ya,ja:Ga,zh:$a},ft=t=>t.trimEnd().split(`
`),Ko=new Map(ft(Xe).map((t,e)=>[t,e]));var tc=ft(Xe);var Xa=t=>!!Za[t],K=(t,e,...a)=>{let n=Ko.get(e);return(n===void 0?e:ft(Za[t]||Xe)[n]).replace(/\{(\d)\}/g,(r,c)=>a[c])};function Ja(t){let e=t.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let a of[12,15,18,21,24])for(let n=0;n+a<=e.length;n++)if(Ha(e.slice(n,n+a).join(" ")))return!0;return t.split(/[^A-Za-z0-9]+/).some(a=>{if(/^(0x)?[0-9a-f]{64}$/i.test(a)||a.length<50||a.length>53)return!1;try{return Ia(a),!0}catch{return!1}})}function Tn(t,e){t=String(t);let a=t[0]==="-";a&&(t=t.slice(1)),t=t.padStart(e+1,"0");let n=t.slice(0,t.length-e),r=e?t.slice(-e).replace(/0+$/,""):"";return(a?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(r?"."+r:"")}var Yo=`en|Open HTMLCOIN|Welcome to HTMLCOIN. Open the app for your wallet, news and support, or send me an address that starts with H to see its balance.|I deleted your message because it contained wallet words or a private key. That wallet is no longer safe. Make a new one and move your coins there when sending opens.|I will remember this address for /balance. Send /forget to delete it.|The address was deleted.
tl|Buksan ang HTMLCOIN|Maligayang pagdating sa HTMLCOIN. Buksan ang app para sa iyong wallet, balita at tulong, o magpadala ng address na nagsisimula sa H para makita ang balanse nito.|Binura ko ang iyong mensahe dahil may mga salita ito ng wallet o private key. Hindi na ligtas ang wallet na iyon. Gumawa ng bago at ilipat doon ang iyong mga coin kapag bukas na ang pagpapadala.|Tatandaan ko ang address na ito para sa /balance. Ipadala ang /forget para burahin ito.|Nabura na ang address.
ur|HTMLCOIN کھولیں|HTMLCOIN میں خوش آمدید۔ والٹ، خبروں اور مدد کے لیے ایپ کھولیں، یا بیلنس دیکھنے کے لیے H سے شروع ہونے والا ایڈریس بھیجیں۔|میں نے آپ کا پیغام مٹا دیا کیونکہ اس میں والٹ کے الفاظ یا پرائیویٹ کی تھی۔ وہ والٹ اب محفوظ نہیں۔ نیا والٹ بنائیں اور بھیجنے کی سہولت کھلنے پر اپنے کوائن اس میں منتقل کریں۔|یہ ایڈریس /balance کے لیے یاد رہے گا۔ مٹانے کے لیے /forget بھیجیں۔|ایڈریس مٹا دیا گیا۔
hi|HTMLCOIN खोलें|HTMLCOIN में आपका स्वागत है। वॉलेट, समाचार और सहायता के लिए ऐप खोलें, या बैलेंस देखने के लिए H से शुरू होने वाला पता भेजें।|मैंने आपका संदेश मिटा दिया क्योंकि उसमें वॉलेट के शब्द या निजी कुंजी थी। वह वॉलेट अब सुरक्षित नहीं है। नया वॉलेट बनाएँ और भेजना खुलने पर अपने कॉइन उसमें ले जाएँ।|मैं यह पता /balance के लिए याद रखूँगा। मिटाने के लिए /forget भेजें।|पता मिटा दिया गया।
ar|افتح HTMLCOIN|مرحبًا بك في HTMLCOIN. افتح التطبيق للمحفظة والأخبار والدعم، أو أرسل عنوانًا يبدأ بحرف H لرؤية رصيده.|حذفت رسالتك لأنها احتوت على كلمات محفظة أو مفتاح خاص. لم تعد تلك المحفظة آمنة. أنشئ محفظة جديدة وانقل عملاتك إليها عند فتح الإرسال.|سأتذكر هذا العنوان لأمر /balance. أرسل /forget لحذفه.|حُذف العنوان.
fa|باز کردن HTMLCOIN|به HTMLCOIN خوش آمدید. برای کیف پول، خبرها و پشتیبانی برنامه را باز کنید یا آدرسی را که با H شروع می‌شود بفرستید تا موجودی آن را ببینید.|پیام شما را پاک کردم چون کلمات کیف پول یا کلید خصوصی داشت. آن کیف پول دیگر امن نیست. کیف پول جدیدی بسازید و وقتی ارسال باز شد کوین‌ها را به آن منتقل کنید.|این آدرس را برای /balance به خاطر می‌سپارم. برای حذف /forget بفرستید.|آدرس حذف شد.
es|Abrir HTMLCOIN|Te damos la bienvenida a HTMLCOIN. Abre la app para tu monedero, noticias y ayuda, o envíame una dirección que empiece por H para ver su saldo.|Borré tu mensaje porque contenía palabras de un monedero o una clave privada. Ese monedero ya no es seguro. Crea uno nuevo y pasa allí tus monedas cuando se abran los envíos.|Recordaré esta dirección para /balance. Envía /forget para borrarla.|La dirección se ha borrado.
pt|Abrir HTMLCOIN|Boas-vindas à HTMLCOIN. Abra o app para sua carteira, notícias e suporte, ou envie um endereço que comece com H para ver o saldo.|Apaguei sua mensagem porque ela continha palavras de carteira ou uma chave privada. Essa carteira não é mais segura. Crie outra e passe suas moedas para ela quando o envio for aberto.|Vou lembrar deste endereço para /balance. Envie /forget para apagá-lo.|O endereço foi apagado.
fr|Ouvrir HTMLCOIN|Bienvenue sur HTMLCOIN. Ouvrez l'application pour votre portefeuille, les actualités et l'aide, ou envoyez-moi une adresse commençant par H pour voir son solde.|J'ai supprimé votre message car il contenait des mots de portefeuille ou une clé privée. Ce portefeuille n'est plus sûr. Créez-en un nouveau et transférez-y vos pièces quand l'envoi ouvrira.|Je garde cette adresse pour /balance. Envoyez /forget pour la supprimer.|L'adresse a été supprimée.
de|HTMLCOIN öffnen|Willkommen bei HTMLCOIN. Öffne die App für Wallet, Neuigkeiten und Hilfe, oder sende mir eine Adresse, die mit H beginnt, um ihr Guthaben zu sehen.|Ich habe deine Nachricht gelöscht, weil sie Wallet-Wörter oder einen privaten Schlüssel enthielt. Diese Wallet ist nicht mehr sicher. Erstelle eine neue und verschiebe deine Coins dorthin, sobald das Senden öffnet.|Ich merke mir diese Adresse für /balance. Sende /forget, um sie zu löschen.|Die Adresse wurde gelöscht.
nl|HTMLCOIN openen|Welkom bij HTMLCOIN. Open de app voor je wallet, nieuws en hulp, of stuur me een adres dat met H begint om het saldo te zien.|Ik heb je bericht verwijderd omdat er walletwoorden of een privésleutel in stonden. Die wallet is niet meer veilig. Maak een nieuwe en verplaats je munten zodra verzenden open is.|Ik onthoud dit adres voor /balance. Stuur /forget om het te wissen.|Het adres is gewist.
ru|Открыть HTMLCOIN|Добро пожаловать в HTMLCOIN. Откройте приложение, чтобы попасть в кошелёк, новости и поддержку, или пришлите адрес на букву H, чтобы узнать баланс.|Я удалил ваше сообщение: в нём были слова кошелька или приватный ключ. Этот кошелёк больше не безопасен. Создайте новый и переведите туда монеты, когда откроется отправка.|Я запомню этот адрес для /balance. Отправьте /forget, чтобы удалить его.|Адрес удалён.
tr|HTMLCOIN'i aç|HTMLCOIN'e hoş geldin. Cüzdan, haberler ve destek için uygulamayı aç veya bakiyesini görmek için H ile başlayan bir adres gönder.|Mesajını sildim çünkü cüzdan kelimeleri veya özel anahtar içeriyordu. O cüzdan artık güvenli değil. Yeni bir cüzdan oluştur ve gönderim açılınca coinlerini oraya taşı.|Bu adresi /balance için hatırlayacağım. Silmek için /forget gönder.|Adres silindi.
id|Buka HTMLCOIN|Selamat datang di HTMLCOIN. Buka aplikasi untuk dompet, berita, dan bantuan, atau kirim alamat yang diawali H untuk melihat saldonya.|Saya menghapus pesan Anda karena berisi kata dompet atau kunci pribadi. Dompet itu tidak aman lagi. Buat yang baru dan pindahkan koin Anda saat pengiriman dibuka.|Saya akan mengingat alamat ini untuk /balance. Kirim /forget untuk menghapusnya.|Alamat sudah dihapus.
vi|Mở HTMLCOIN|Chào mừng đến với HTMLCOIN. Mở ứng dụng để dùng ví, xem tin và nhận hỗ trợ, hoặc gửi địa chỉ bắt đầu bằng H để xem số dư.|Tôi đã xóa tin nhắn của bạn vì có cụm từ ví hoặc khóa riêng. Ví đó không còn an toàn. Hãy tạo ví mới và chuyển coin sang khi chức năng gửi mở.|Tôi sẽ nhớ địa chỉ này cho lệnh /balance. Gửi /forget để xóa.|Đã xóa địa chỉ.
ko|HTMLCOIN 열기|HTMLCOIN에 오신 것을 환영합니다. 앱에서 지갑, 소식, 지원을 이용하거나 H로 시작하는 주소를 보내 잔액을 확인하세요.|메시지에 지갑 단어나 개인 키가 있어 삭제했습니다. 그 지갑은 더 이상 안전하지 않습니다. 새 지갑을 만들고 전송이 열리면 코인을 옮기세요.|이 주소를 /balance용으로 기억합니다. 지우려면 /forget을 보내세요.|주소를 삭제했습니다.
ja|HTMLCOINを開く|HTMLCOINへようこそ。アプリを開くとウォレット、お知らせ、サポートを使えます。Hで始まるアドレスを送ると残高が分かります。|ウォレットの単語または秘密鍵が含まれていたため、メッセージを削除しました。そのウォレットはもう安全ではありません。新しいものを作り、送金が使えるようになったらコインを移してください。|このアドレスを/balance用に覚えます。消すには/forgetを送ってください。|アドレスを削除しました。
zh|打开 HTMLCOIN|欢迎来到 HTMLCOIN。打开应用可使用钱包、查看消息和获取支持，也可以发送以 H 开头的地址来查询余额。|我已删除你的消息，因为其中含有钱包单词或私钥。那个钱包已不安全。请创建新钱包，并在转账开放后把币转过去。|我会为 /balance 记住此地址。发送 /forget 可将其删除。|地址已删除。`,be=Object.fromEntries(Yo.split(`
`).map(t=>{let e=t.split("|");if(e.length!==6)throw new Error("bad line "+e[0]);return[e[0],{open:e[1],hi:e[2],bad:e[3],saved:e[4],forgot:e[5]}]}));var Wa=process.env.TG_TOKEN||"",$o=process.env.TG_API||"https://api.telegram.org",Zo=process.env.HUB_URL||"http://htmlcoin-web:8799",er=process.env.SITE_URL||"https://htmlcoin.digitalbloomco.us",nr=t=>String(t).split(Wa||"\0").join("***"),ze=(...t)=>console.log(new Date().toISOString(),...t.map(nr)),ht=t=>new Promise(e=>setTimeout(e,t));async function ye(t,e={},a=2e4){let n=await fetch(`${$o}/bot${Wa}/${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout(a)}),r=await n.json();if(!r.ok){let c=new Error(t+": "+r.description);throw c.code=r.error_code,c.wait=r.parameters&&r.parameters.retry_after,c}return r.result}if(process.argv[2]==="check")try{let t=await ye("getMe");console.log("OK: bot @"+t.username),process.exit(0)}catch(t){console.log("STOP: Telegram did not accept this token ("+nr(t.message)+")"),process.exit(1)}var Re=new Go((process.env.DATA_DIR||"/data")+"/bot.db");Re.exec("PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY; CREATE TABLE IF NOT EXISTS chats(id INTEGER PRIMARY KEY, address TEXT NOT NULL); CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT NOT NULL);");var Cn=async t=>{let e=await fetch(Zo+t,{signal:AbortSignal.timeout(2e4)}),a=await e.json();if(!e.ok)throw new Error(a.error||"hub");return a},mt=(t,e)=>new Date(e*1e3).toLocaleDateString(t==="en"?"en-GB":t,{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"long",year:"numeric"}),Xo=t=>{let e=String(t.from&&t.from.language_code||"en").toLowerCase().replace(/^fil/,"tl").slice(0,2);return Xa(e)?e:"en"},Te=(t,e="/",a)=>({inline_keyboard:[[{text:a||be[t].open,web_app:{url:er+e.replace(/^([^#]*)/,"$1?tg=1")}}]]}),Qa={syncing:"Copying the chain",paused:"Chain is paused",live:"Chain is running",offline:"Node is offline"};async function Jo(t){let e=await Cn("/api/status"),a=[K(t,Qa[e.state]||Qa.offline)];return e.height&&a.push(K(t,"{0}% copied. Latest block here: {1}. Connected nodes: {2}.",Math.min(100,e.height/e.target*100).toFixed(1),mt(t,e.tipTime),e.peers)),a.join(`
`)}async function Qo(t,e){let a=ut(e),n=await Cn("/api/address/"+e),r=[e,Tn(n.balance,8)+" HTML"];if(n.immature!=="0"&&r.push(K(t,"Still maturing from staking or mining: {0} HTML",Tn(n.immature,8))),a.kind==="key")try{for(let c of(await Cn("/api/tokens/"+a.hash)).tokens)c.balance!=="0"&&r.push(Tn(c.balance,c.decimals)+" "+c.symbol)}catch{r.push(K(t,"Token balances could not be loaded."))}return r.push("",n.state==="syncing"&&n.tipTime?K(t,"Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",mt(t,n.tipTime)):n.state==="paused"?K(t,"Balance on {0}, the latest block we have.",mt(t,n.tipTime)):n.state==="offline"?K(t,"The node is offline, so this may be old."):""),r.join(`
`).trim()}var gt=new Map;setInterval(()=>gt.clear(),6e4).unref();async function Wo(t){let e=(t.text||t.caption||"").trim(),a=t.chat.id;if(!e)return;let n=Xo(t),r=(d,f)=>ye("sendMessage",{chat_id:a,text:d,reply_markup:f,link_preview_options:{is_disabled:!0}});if(Ja(e)){let d=!0;try{await ye("deleteMessage",{chat_id:a,message_id:t.message_id})}catch{d=!1}d&&await r(be[n].bad);return}if(t.chat.type!=="private")return;let c=(gt.get(a)||0)+1;if(gt.set(a,c),c>20){c===21&&await r(K(n,"Too many tries. Please wait and try again."));return}let[o,i]=e.split(/\s+/),l=o.startsWith("/")?o.slice(1).split("@")[0].toLowerCase():"";try{if(l==="start"||l==="help"||l==="app")return await r(be[n].hi+`

`+K(n,"Never send your 12 words, private key or password."),Te(n));if(l==="status")return await r(await Jo(n),Te(n,"/app#home"));if(l==="support")return await r(K(n,"Ask the team"),Te(n,"/app#support",K(n,"Support")));if(l==="news"){let u=(await Cn("/api/desk/news")).news.slice(0,3);return await r(u.length?u.map(b=>b.title+`
`+b.body.slice(0,900)).join(`

`):K(n,"No news yet. Updates about the restart will appear here."),Te(n,"/app#news",K(n,"News")))}if(l==="forget")return Re.prepare("DELETE FROM chats WHERE id=?").run(a),await r(be[n].forgot);let d=Re.prepare("SELECT address FROM chats WHERE id=?").get(a),f=l==="balance"?i||d&&d.address:l?null:e;if(!f)return await r(be[n].hi,Te(n));if(!/^[A-Za-z0-9]{20,64}$/.test(f)||!ut(f))return await r(K(n,"This is not an HTMLCOIN address.")+`

`+be[n].hi,Te(n));let p=await Qo(n,f),s=!d||d.address!==f;s&&Re.prepare("INSERT INTO chats(id,address) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET address=excluded.address").run(a,f),await r(p+(s?`

`+be[n].saved:""),Te(n,"/app#wallet",K(n,"Wallet")))}catch(d){ze("message",d.message),await r(K(n,"The node is busy or offline. Try again soon.")).catch(()=>{})}}async function ei(){let t=await ye("getMe");ze("bot @"+t.username),await ye("deleteWebhook",{drop_pending_updates:!1}),await ye("setChatMenuButton",{menu_button:{type:"web_app",text:"HTMLCOIN",web_app:{url:er+"/?tg=1"}}}),await ye("setMyCommands",{commands:[["app","Open HTMLCOIN"],["balance","Balance of your address"],["status","Network status"],["news","News from the team"],["support","Ask the team"],["forget","Delete your saved address"]].map(([e,a])=>({command:e,description:a}))})}var tr=!1;for(let t of["SIGTERM","SIGINT"])process.on(t,()=>{tr=!0,process.exit(0)});for(;;)try{await ei();break}catch(t){ze("setup",t.message),t.code===401||t.code===404?(ze("The token was refused. Set it again."),await ht(3e5)):await ht(1e4)}var ni=Re.prepare("SELECT v FROM kv WHERE k=?"),ti=Re.prepare("INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v"),pt=Number((ni.get("offset")||{v:0}).v);for(;!tr;)try{let t=await ye("getUpdates",{offset:pt,timeout:50,allowed_updates:["message"]},65e3);for(let e of t)if(pt=e.update_id+1,ti.run("offset",String(pt)),e.message)try{await Wo(e.message)}catch(a){ze("send",a.message)}}catch(t){ze("poll",t.message),await ht((t.wait||5)*1e3)}
/*! Bundled license information:

@scure/bip39/index.js:
  (*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/der.js:
@noble/curves/abstract/weierstrass.js:
@noble/curves/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
