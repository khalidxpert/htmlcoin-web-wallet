import{DatabaseSync as ci}from"node:sqlite";import{randomBytes as ui}from"node:crypto";function La(a){return a instanceof Uint8Array||ArrayBuffer.isView(a)&&a.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in a&&a.BYTES_PER_ELEMENT===1}var on=a=>a?`"${a}" `:"";function Be(a,e=""){if(typeof a!="number")throw new TypeError(on(e)+"expected number, got "+typeof a);if(!Number.isSafeInteger(a)||a<0)throw new RangeError(on(e)+"expected integer >= 0, got "+a);return a}function Ma(a,e=""){if(typeof a!="boolean")throw new TypeError(on(e)+"expected boolean, got type="+typeof a);return a}function Fe(a,e,t=""){if(La(a)&&(e===void 0||a.length===e))return a;e!==void 0&&Be(e,"length");let n=La(a),o=e!==void 0?` of length ${e}`:"",l=n?`length=${a.length}`:`type=${typeof a}`,i=on(t)+"expected Uint8Array"+o+", got "+l;throw n?new RangeError(i):new TypeError(i)}function Sn(a,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(a.destroyed)throw new Error("hash was destroyed");if(e&&a.finished)throw new Error("digest() was already called")}function Na(a,e){Fe(a,void 0,"output");let t=e.outputLen;if(!(a.length>=t))throw new RangeError('"output" expected length >= '+t)}function zn(a){return new DataView(a.buffer,a.byteOffset,a.byteLength)}function Oa(a,e,t,n=!1){let o=Uint8Array.prototype,l=Object.getPrototypeOf,i=ArrayBuffer.isView,r=Object.prototype.hasOwnProperty,d=Object.getOwnPropertyDescriptor(l(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((g,m)=>n&&m!==void 0||!i(g)||l(g)!==o||d.call(g)!=="Uint8Array"||r.call(g,"length")||r.call(g,"buffer")||r.call(g,"byteOffset")||r.call(g,"byteLength")||g.length>e?a(g,m):t(g,g.length),a))}function vo(a,e,t){let n=e(void 0);return a.outputLen=n.outputLen,a.blockLen=n.blockLen,a.canXOF=n.canXOF,a.create=o=>e(o),t&&Object.assign(a,t),Object.freeze(a)}function Ea(a,e){return vo((n,o)=>{let l=a(o);try{return l.update(n).digest()}catch(i){throw l.destroy(),i}},a,e)}var Aa=a=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,a])});var To=a=>a/2**32|0,Co=a=>a>>>0;function Ia(a,e,t,n){let o=To(t),l=Co(t);a.setUint32(e,n?l:o,n),a.setUint32(e+4,n?o:l,n)}var rn=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,o){Be(e,"blockLen"),Be(t,"outputLen"),Be(n,"padOffset"),Ma(o,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=o,this.buffer=new Uint8Array(e),this.view=zn(this.buffer)}update(e){Sn(this),Fe(e);let{view:t,buffer:n,blockLen:o}=this,l=e.length,i=!1;for(let r=0;r<l;){let d=Math.min(o-this.pos,l-r);if(d===o){if(l-r<2*o&&e.byteLength-r>=o){n.set(l===o?e:e.subarray(r,r+o)),this.process(t,0),n.fill(0),r+=o,i=!0;continue}let c=zn(e);for(;o<=l-r;r+=o)this.process(c,r);i=!0;continue}n.set(r===0&&d===l?e:e.subarray(r,r+d),this.pos),this.pos+=d,r+=d,this.pos===o&&(this.process(t,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){Sn(this),Na(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:o,isLE:l}=this,{pos:i}=this;t[i++]=128,t.fill(0,i),this.padOffset>o-i&&(this.process(n,0),t.fill(0)),Ia(n,o-8,this.length*8,l),this.process(n,0),this.roundClean();let r=this.outputLen,d=r/4,c=this.get();if(r%4||d>c.length)throw new Error("invalid outputLen");for(let g=0,m=0;g<d;g++,m+=4){let s=c[g];l?(e[m]=s,e[m+1]=s>>>8,e[m+2]=s>>>16,e[m+3]=s>>>24):(e[m]=s>>>24,e[m+1]=s>>>16,e[m+2]=s>>>8,e[m+3]=s)}}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:t,length:n,finished:o,destroyed:l,pos:i}=this;return e.destroyed=l,e.finished=o,e.length=n,e.pos=i,i&&e.buffer.set(t),e}clone(){return this._cloneInto()}};function Rn(a,e,t){let n=0;for(let o=2,l=0;l<a.length;o++){let i=2;for(;o%i;)i++;if(i===o){let r=e(o)%1*4294967296|0;a[l++]=r,n=(n<<5)-n+r|0}}if(n!==t)throw new Error("invalid SHA2 constants");return a}var jn=Rn(new Uint32Array(8),Math.sqrt,-1516613119);var Ba=Rn(new Int32Array(64),Math.cbrt,-366505483),sn=new Int32Array(new ArrayBuffer(64)),Dn=!1;function Ho(a,e,t){a[e]=t>>>24,a[e+1]=t>>>16,a[e+2]=t>>>8,a[e+3]=t}var xo=new Int32Array(8);function Sa(a,e){let t=a[0],n=a[1],o=a[2],l=a[3],i=a[4],r=a[5],d=a[6],c=a[7],g=0,m=0;for(let s=0;s<64;s+=2){let u=s&15,f=e[u];if(s>=16){let v=e[u+1&15],M=e[u+14&15];f=(f+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(e[u+9&15]+((M>>>17|M<<15)^(M>>>19|M<<13)^M>>>10)|0)|0,e[u]=f}g=((c+Ba[s]|0)+f|0)+(d^i&(r^d))|0,g=g+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,m=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&n^o&(t^n))|0,c=d,d=r,r=i,i=l+g|0,l=o,o=n,n=t,t=g+m|0;let y=s+1&15,T=e[y];if(s>=16){let v=e[y+1&15],M=e[y+14&15];T=(T+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(e[y+9&15]+((M>>>17|M<<15)^(M>>>19|M<<13)^M>>>10)|0)|0,e[y]=T}g=((c+Ba[s+1]|0)+T|0)+(d^i&(r^d))|0,g=g+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,m=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&n^o&(t^n))|0,c=d,d=r,r=i,i=l+g|0,l=o,o=n,n=t,t=g+m|0}a[0]=t+a[0]|0,a[1]=n+a[1]|0,a[2]=o+a[2]|0,a[3]=l+a[3]|0,a[4]=i+a[4]|0,a[5]=r+a[5]|0,a[6]=d+a[6]|0,a[7]=c+a[7]|0}function Lo(a,e,t,n,o,l){l.set(t);for(let r=0;;r+=64){let d=Math.min(64,Math.max(0,e-r)),c=0;for(;c+4<=d;c+=4){let u=r+c;o[c>>>2]=a[u]<<24|a[u+1]<<16|a[u+2]<<8|a[u+3]}for(let u=c>>>2;u<16;u++)o[u]=0;let g=0,m=24;for(;c<d;c++,m-=8)g|=a[r+c]<<m;e>=r&&d<64&&(o[c>>>2]=g|128<<m);let s=e-r<56;if(s&&(o[15]=e*8),Sa(l,o),s)break}let i=new Uint8Array(n);for(let r=0;r<n;r+=4)Ho(i,r,l[r>>>2]);return i}function Mo(a,e,t,n){let o=!Dn,l=o?sn:new Int32Array(16),i=o?xo:new Int32Array(8);o&&(Dn=!0);try{return Lo(a,e,t,n,l,i)}finally{for(let r=0;r<16;r++)l[r]=0;for(let r=0;r<8;r++)i[r]=0;o&&(Dn=!1)}}function No(a,e){let t=a.outputLen;return Oa(a,119,(n,o)=>Mo(n,o,e,t))}var Pn=class extends rn{S;constructor(e,t){super(64,e,8,!1);let n=new Int32Array(8);n.set(t),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let n=0;n<16;n++,t+=4)sn[n]=e.getInt32(t,!1);Sa(this.S,sn)}roundClean(){for(let e=0;e<16;e++)sn[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},qn=class extends Pn{constructor(){super(32,jn)}};var za=No(Ea(()=>new qn,Aa(1)),jn);function Ra(a){for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);if(t>=55296&&t<=56319){if(e+1>=a.length)return!1;let n=a.charCodeAt(++e);if(n<56320||n>57343)return!1}else if(t>=56320&&t<=57343)return!1}return!0}function Oo(a){if(typeof a!="string")throw new TypeError("invalid mnemonic type: "+typeof a);if(!Ra(a))throw new TypeError("expected well-formed Unicode string");return a.normalize("NFKD")}function Eo(a){let e=Oo(a),t=e.split(" ");if(![12,15,18,21,24].includes(t.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:t}}function Ao(a){if(Fe(a),![16,20,24,28,32].includes(a.length))throw new RangeError("invalid entropy length")}var Io=a=>{let e=8-a.length/4;return za(a)[0]>>e<<e};function Bo(a){if(!Array.isArray(a)||a.length!==2048||typeof a[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");a.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!Ra(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function So(a,e){Bo(e);let t=a.length/3*4,n=new Uint8Array(t+1),o=0,l=0,i=0;for(let d of a){let c=e.indexOf(d);if(c===-1)throw new Error("Unknown word: "+d);for(o=o<<11|c,l+=11;l>=8;)l-=8,n[i++]=o>>>l&255;o&=(1<<l)-1}l>0&&(n[i]=o<<8-l);let r=n.subarray(0,t);if(n[t]!==Io(r))throw new Error("Invalid checksum");return Uint8Array.from(r)}function zo(a,e){let{words:t}=Eo(a),n=So(t,e);return Ao(n),n}function ja(a,e){try{zo(a,e)}catch{return!1}return!0}var Da=Object.freeze(`abandon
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
`));var Ro=a=>Object.freeze(a());function jo(a){return a instanceof Uint8Array||ArrayBuffer.isView(a)&&a.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in a&&a.BYTES_PER_ELEMENT===1}function Ge(a){if(!jo(a))throw new TypeError("Uint8Array expected")}function _a(a){if(typeof a!="function")throw new TypeError("function expected");return!0}function Ka(a,e){if(typeof e!="string")throw new TypeError(`${a}: string expected`);return!0}function Do(a,e="number"){if(typeof a!="number")throw new TypeError(`${e}: expected number, got ${typeof a}`);if(!Number.isSafeInteger(a))throw new RangeError(`${e}: expected safe integer, got ${a}`)}function Po(...a){let e=l=>l,t=(l,i)=>r=>l(i(r)),n=a.map(l=>l.encode).reduceRight(t,e),o=a.map(l=>l.decode).reduce(t,e);return{encode:n,decode:o}}function qo(...a){return Po(...a)}var Pa=(()=>{try{let a=new TextDecoder;return a.decode(Uint8Array.of(65,48,43,127))==="A0+"?a:void 0}catch{return}})(),_n=8192;function _o(a){let e=a.length;if(Pa!==void 0&&e>=12)return Pa.decode(a);if(e<=_n)return String.fromCharCode.apply(null,a);let t="";for(let n=0;n<e;n+=_n)t+=String.fromCharCode.apply(null,a.subarray(n,n+_n));return t}function Ko(a,e){let t=a.length;if(t>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(t),o=new Int8Array(128).fill(-1);for(let l=0;l<t;l++){let i=a.charCodeAt(l);if(a.codePointAt(l)!==i||i>127)throw new Error("alphabet: single-char ASCII letters only");n[l]=i,o[i]=l}if(e!==void 0)for(let l of Object.keys(e)){let i=l.charCodeAt(0),r=o[e[l].charCodeAt(0)];if(l.length!==1||i>127||r===void 0||r===-1)throw new Error(`alphabet: invalid alias ${l}`);o[i]=r}return{encode:l=>{let i=new Uint8Array(l.length);for(let r=0;r<l.length;r++){let d=l[r],c=n[d];if(c===void 0)throw new Error(`alphabet.encode: invalid digit ${d}`);i[r]=c}return _o(i)},decode:l=>{Ka("decode",l);let i=l.length,r=new Uint8Array(i);for(let d=0;d<i;d++){let c=l.charCodeAt(d),g=c<128?o[c]:-1;if(g===-1)throw new Error(`Unknown letter "${l[d]}". Allowed: ${a}`);r[d]=g}return r}}}function Vo(a,e){if(Do(a),a<=0)throw new RangeError(`checksum length must be positive: ${a}`);_a(e);let t=e;return{encode(n){Ge(n);let o=t(n).slice(0,a),l=new Uint8Array(n.length+a);return l.set(n),l.set(o,n.length),l},decode(n){Ge(n);let o=n.slice(0,-a),l=n.slice(-a),i=t(o).slice(0,a);for(let r=0;r<a;r++)if(i[r]!==l[r])throw new Error("Invalid checksum");return o}}}var Uo=656356768;var qa=65536,Fo=2048,Go=4096,Yo=(a,e)=>({encode:t=>{Ge(t);let n=t.length;if(n===0)return new Uint8Array(0);if(n>=qa)throw new Error("invalid length");let o=0;for(;o<n-1&&t[o]===0;)o++;let l=Math.ceil(n/2),i=new Uint16Array(l),r=n&1;r&&(i[0]=t[0]);for(let f=r,y=r;f<n;f+=2,y++)i[y]=t[f]<<8|t[f+1];let d=[],c=0;for(;c<l;){let f=0;for(let y=c;y<l;y++){let T=f*65536+i[y],v=Math.floor(T/e);f=T-v*e,i[y]=v,v===0&&y===c&&c++}d.push(f)}let g=d.length-1,m=g*5;for(let f=d[g];m++,!(f<a);f=Math.floor(f/a));let s=new Uint8Array(o+m),u=s.length-1;for(let f=0;f<g;f++){let y=d[f];for(let T=0;T<5;T++)s[u--]=y%a,y=Math.floor(y/a)}for(let f=d[g];u>=o;f=Math.floor(f/a))s[u--]=f%a;return s},decode:t=>{Ge(t);let n=t.length;if(n===0)return new Uint8Array(0);if(n>=qa)throw new Error("invalid length");let o=0;for(;o<n-1&&t[o]===0;)o++;let l=new Uint16Array(Math.ceil(n*6/16)+1),i=0,r=0,d=n%5||5;for(;r<n;){let s=0,u=1;for(let y=r+d;r<y;r++){let T=t[r];if(T>=a)throw new Error(`invalid integer: ${T}`);s=s*a+T,u*=a}d=5;let f=s;for(let y=0;y<i;y++){let T=l[y]*u+f;f=Math.floor(T/65536),l[y]=T-f*65536}for(;f>0;f=Math.floor(f/65536))l[i++]=f%65536}let c=i===0?1:i*2-(l[i-1]<256?1:0),g=new Uint8Array(o+c),m=g.length-1;for(let s=0;s<i;s++){let u=l[s];g[m--]=u&255,m>=o&&(g[m--]=u>>8)}return g}}),Wo=(a,e)=>{let t=Ko(e);return{encode(n){if(Ge(n),n.length>Fo)throw new Error("invalid length");return t.encode(a.encode(n))},decode(n){if(Ka("baseN.decode",n),n.length>Go)throw new Error("invalid length");return a.decode(t.decode(n))}}},Jo=Yo(58,Uo);var Zo=a=>Wo(Jo,a),$o=Ro(()=>Zo("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var Va=a=>{_a(a);let e=a;return qo(Vo(4,t=>e(e(t))),$o)};var Xo=a=>a/2**32|0,Qo=a=>a>>>0;function Ua(a,e,t,n){let o=Xo(t),l=Qo(t);a.setUint32(e,n?l:o,n),a.setUint32(e+4,n?o:l,n)}function ln(a){return a instanceof Uint8Array||ArrayBuffer.isView(a)&&a.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in a&&a.BYTES_PER_ELEMENT===1}var Ye=a=>a?`"${a}" `:"";function Q(a,e=""){if(typeof a!="number")throw new TypeError(Ye(e)+"expected number, got "+typeof a);if(!Number.isSafeInteger(a)||a<0)throw new RangeError(Ye(e)+"expected integer >= 0, got "+a);return a}function dn(a,e="outputLen"){if(Q(a,e),a>=2**29)throw new RangeError(Ye(e)+"expected fewer than 2^29 bytes");return a}function Ga(a,e=""){if(typeof a!="boolean")throw new TypeError(Ye(e)+"expected boolean, got type="+typeof a);return a}function le(a,e,t=""){if(ln(a)&&(e===void 0||a.length===e))return a;e!==void 0&&Q(e,"length");let n=ln(a),o=e!==void 0?` of length ${e}`:"",l=n?`length=${a.length}`:`type=${typeof a}`,i=Ye(t)+"expected Uint8Array"+o+", got "+l;throw n?new RangeError(i):new TypeError(i)}function cn(a){if(typeof a!="function"||typeof a.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(a,"tupleMode")&&a.tupleMode)throw new TypeError("expected a byte-stream hash");if(Q(a.outputLen),Q(a.blockLen),a.outputLen<1||a.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function xe(a,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(a.destroyed)throw new Error("hash was destroyed");if(e&&a.finished)throw new Error("digest() was already called")}function un(a,e){le(a,void 0,"output");let t=e.outputLen;if(!(a.length>=t))throw new RangeError('"output" expected length >= '+t)}function We(...a){for(let e=0;e<a.length;e++)a[e].fill(0)}function Kn(a){return new DataView(a.buffer,a.byteOffset,a.byteLength)}var Ya=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",er=Array.from({length:256},(a,e)=>e.toString(16).padStart(2,"0"));function gn(a){if(le(a),Ya)return a.toHex();let e=[],t="";for(let n of a)e.push(er[n]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")}function Fa(a){return a>=48&&a<=57?a-48:a>=65&&a<=70?a-55:a>=97&&a<=102?a-87:void 0}function Vn(a){if(typeof a!="string")throw new TypeError("hex string expected, got "+typeof a);if(Ya)try{return Uint8Array.fromHex(a)}catch(o){throw o instanceof SyntaxError?new RangeError(o.message):o}let e=a.length,t=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(t);for(let o=0,l=0;o<t;o++,l+=2){let i=Fa(a.charCodeAt(l)),r=Fa(a.charCodeAt(l+1));if(i===void 0||r===void 0){let d=a[l]+a[l+1];throw new RangeError('hex string expected, got non-hex character "'+d+'" at index '+l)}n[o]=i*16+r}return n}function Wa(...a){let e=0;for(let n=0;n<a.length;n++){let o=a[n];le(o),e+=o.length}let t=new Uint8Array(e);for(let n=0,o=0;n<a.length;n++){let l=a[n];t.set(l,o),o+=l.length}return t}function Ja(a,e){try{return dn(a.outputLen),a.update(e).digest()}catch(t){throw a.destroy(),t}}function Za(a){let e;try{return e=new Uint8Array(dn(a.outputLen)),a.digestInto(e),e}catch(t){throw e&&We(e),a.destroy(),t}}function mn(a,e,t,n=!1){let o=Uint8Array.prototype,l=Object.getPrototypeOf,i=ArrayBuffer.isView,r=Object.prototype.hasOwnProperty,d=Object.getOwnPropertyDescriptor(l(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((g,m)=>n&&m!==void 0||!i(g)||l(g)!==o||d.call(g)!=="Uint8Array"||r.call(g,"length")||r.call(g,"buffer")||r.call(g,"byteOffset")||r.call(g,"byteLength")||g.length>e?a(g,m):t(g,g.length),a))}function nr(a,e,t){let n=e(void 0);return a.outputLen=n.outputLen,a.blockLen=n.blockLen,a.canXOF=n.canXOF,a.create=o=>e(o),t&&Object.assign(a,t),Object.freeze(a)}function hn(a,e){return nr((n,o)=>{let l=a(o);try{return l.update(n).digest()}catch(i){throw l.destroy(),i}},a,e)}function $a(a=32){Q(a,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(a>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${a}`);return e.getRandomValues(new Uint8Array(a))}var Xa=a=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,a])});var Se=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,o){Q(e,"blockLen"),Q(t,"outputLen"),Q(n,"padOffset"),Ga(o,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=o,this.buffer=new Uint8Array(e),this.view=Kn(this.buffer)}update(e){xe(this),le(e);let{view:t,buffer:n,blockLen:o}=this,l=e.length,i=!1;for(let r=0;r<l;){let d=Math.min(o-this.pos,l-r);if(d===o){if(l-r<2*o&&e.byteLength-r>=o){n.set(l===o?e:e.subarray(r,r+o)),this.process(t,0),n.fill(0),r+=o,i=!0;continue}let c=Kn(e);for(;o<=l-r;r+=o)this.process(c,r);i=!0;continue}n.set(r===0&&d===l?e:e.subarray(r,r+d),this.pos),this.pos+=d,r+=d,this.pos===o&&(this.process(t,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){xe(this),un(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:o,isLE:l}=this,{pos:i}=this;t[i++]=128,t.fill(0,i),this.padOffset>o-i&&(this.process(n,0),t.fill(0)),Ua(n,o-8,this.length*8,l),this.process(n,0),this.roundClean();let r=this.outputLen,d=r/4,c=this.get();if(r%4||d>c.length)throw new Error("invalid outputLen");for(let g=0,m=0;g<d;g++,m+=4){let s=c[g];l?(e[m]=s,e[m+1]=s>>>8,e[m+2]=s>>>16,e[m+3]=s>>>24):(e[m]=s>>>24,e[m+1]=s>>>16,e[m+2]=s>>>8,e[m+3]=s)}}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:t,length:n,finished:o,destroyed:l,pos:i}=this;return e.destroyed=l,e.finished=o,e.length=n,e.pos=i,i&&e.buffer.set(t),e}clone(){return this._cloneInto()}};function Un(a,e,t){let n=0;for(let o=2,l=0;l<a.length;o++){let i=2;for(;o%i;)i++;if(i===o){let r=e(o)%1*4294967296|0;a[l++]=r,n=(n<<5)-n+r|0}}if(n!==t)throw new Error("invalid SHA2 constants");return a}var Fn=Un(new Uint32Array(8),Math.sqrt,-1516613119);var Qa=Un(new Int32Array(64),Math.cbrt,-366505483),pn=new Int32Array(new ArrayBuffer(64)),Gn=!1;function ar(a,e,t){a[e]=t>>>24,a[e+1]=t>>>16,a[e+2]=t>>>8,a[e+3]=t}var tr=new Int32Array(8);function et(a,e){let t=a[0],n=a[1],o=a[2],l=a[3],i=a[4],r=a[5],d=a[6],c=a[7],g=0,m=0;for(let s=0;s<64;s+=2){let u=s&15,f=e[u];if(s>=16){let v=e[u+1&15],M=e[u+14&15];f=(f+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(e[u+9&15]+((M>>>17|M<<15)^(M>>>19|M<<13)^M>>>10)|0)|0,e[u]=f}g=((c+Qa[s]|0)+f|0)+(d^i&(r^d))|0,g=g+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,m=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&n^o&(t^n))|0,c=d,d=r,r=i,i=l+g|0,l=o,o=n,n=t,t=g+m|0;let y=s+1&15,T=e[y];if(s>=16){let v=e[y+1&15],M=e[y+14&15];T=(T+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(e[y+9&15]+((M>>>17|M<<15)^(M>>>19|M<<13)^M>>>10)|0)|0,e[y]=T}g=((c+Qa[s+1]|0)+T|0)+(d^i&(r^d))|0,g=g+((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))|0,m=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&n^o&(t^n))|0,c=d,d=r,r=i,i=l+g|0,l=o,o=n,n=t,t=g+m|0}a[0]=t+a[0]|0,a[1]=n+a[1]|0,a[2]=o+a[2]|0,a[3]=l+a[3]|0,a[4]=i+a[4]|0,a[5]=r+a[5]|0,a[6]=d+a[6]|0,a[7]=c+a[7]|0}function or(a,e,t,n,o,l){l.set(t);for(let r=0;;r+=64){let d=Math.min(64,Math.max(0,e-r)),c=0;for(;c+4<=d;c+=4){let u=r+c;o[c>>>2]=a[u]<<24|a[u+1]<<16|a[u+2]<<8|a[u+3]}for(let u=c>>>2;u<16;u++)o[u]=0;let g=0,m=24;for(;c<d;c++,m-=8)g|=a[r+c]<<m;e>=r&&d<64&&(o[c>>>2]=g|128<<m);let s=e-r<56;if(s&&(o[15]=e*8),et(l,o),s)break}let i=new Uint8Array(n);for(let r=0;r<n;r+=4)ar(i,r,l[r>>>2]);return i}function rr(a,e,t,n){let o=!Gn,l=o?pn:new Int32Array(16),i=o?tr:new Int32Array(8);o&&(Gn=!0);try{return or(a,e,t,n,l,i)}finally{for(let r=0;r<16;r++)l[r]=0;for(let r=0;r<8;r++)i[r]=0;o&&(Gn=!1)}}function ir(a,e){let t=a.outputLen;return mn(a,119,(n,o)=>rr(n,o,e,t))}var Yn=class extends Se{S;constructor(e,t){super(64,e,8,!1);let n=new Int32Array(8);n.set(t),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let n=0;n<16;n++,t+=4)pn[n]=e.getInt32(t,!1);et(this.S,pn)}roundClean(){for(let e=0;e<16;e++)pn[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},Wn=class extends Yn{constructor(){super(32,Fn)}};var Je=ir(hn(()=>new Wn,Xa(1)),Fn);function bn(a,e,t=()=>{}){if(!Array.isArray(a))throw new TypeError(`"${e}" expected array, got type=${typeof a}`);for(let n=0;n<a.length;n++)t(a[n],`${e}[${n}]`);return a}var F=(a,e,t)=>le(a,e,t),we=Q;function tt(a,e=""){if(typeof a!="string"){let t=e&&`"${e}" `;throw new TypeError(t+"expected string, got type="+typeof a)}return a}function ke(a,e="object"){if(a===null||typeof a!="object"||Array.isArray(a)||ArrayBuffer.isView(a)||Object.prototype.toString.call(a)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof a}`);return a}var nt=(a,e)=>Object.prototype.hasOwnProperty.call(a,e);function q(a,e){let t=a;if(nt(t,e))return a[e];if(e in t){for(let n=Object.getPrototypeOf(t);n!==null;n=Object.getPrototypeOf(n))if(nt(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function Le(a,e){if(typeof a!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof a}`);return a}var Jn=gn,me=(...a)=>Wa(...a),kn=a=>Vn(a),ze=ln,yn=a=>$a(a),fn=BigInt(0),at=BigInt(1),sr=a=>a?`"${a}" `:"";function ee(a,e=""){if(typeof a!="boolean")throw new TypeError(sr(e)+"expected boolean, got type="+typeof a);return a}function wn(a){if(typeof a=="bigint"){if(!ye(a))throw new RangeError("positive bigint expected, got "+a)}else we(a);return a}function Ze(a,e=""){if(typeof a!="number"){let t=e&&`"${e}" `;throw new TypeError(t+"expected number, got type="+typeof a)}if(!Number.isSafeInteger(a)){let t=e&&`"${e}" `;throw new RangeError(t+"expected safe integer, got "+a)}}function $e(a){let e=wn(a).toString(16);return e.length&1?"0"+e:e}function ot(a){if(typeof a!="string")throw new TypeError("hex string expected, got "+typeof a);return a===""?fn:BigInt("0x"+a)}function de(a){return ot(gn(a))}function Zn(a){return ot(gn(lr(le(a)).reverse()))}function vn(a,e){if(Q(e),e===0)throw new Error("zero output length is invalid");a=wn(a);let t=e*2,n=a.toString(16);if(n.length>t)throw new RangeError("number is too large");return Vn(n.padStart(t,"0"))}function $n(a,e){return vn(a,e).reverse()}function lr(a){return Uint8Array.from(F(a))}function ye(a){return typeof a=="bigint"&&fn<=a}function Xn(a,e,t){return ye(a)&&ye(e)&&ye(t)&&e<=a&&a<t}function Qn(a,e,t,n){if(!Xn(e,t,n))throw new RangeError("expected valid "+a+": "+t+" <= n < "+n+", got "+e)}function Re(a){if(a<fn)throw new Error("expected non-negative bigint, got "+a);return a===fn?0:a.toString(2).length}var Xe=a=>(we(a,"n"),(at<<BigInt(a))-at);function rt(a,e,t){if(Q(a,"hashLen"),Q(e,"qByteLen"),typeof t!="function")throw new TypeError("hmacFn must be a function");let n=T=>new Uint8Array(T),o=Uint8Array.of(),l=Uint8Array.of(0),i=Uint8Array.of(1),r=1e3,d=n(a),c=n(a),g=0,m=()=>{d.fill(1),c.fill(0),g=0},s=(...T)=>t(c,me(d,...T)),u=(T=o)=>{c=s(l,T),d=s(),T.length!==0&&(c=s(i,T),d=s())},f=()=>{if(g++>=r)throw new Error("drbg: tried max amount of iterations");let T=0,v=[];for(;T<e;){d=s();let M=d.slice();v.push(M),T+=d.length}return me(...v)};return(T,v)=>{m(),u(T);let M;for(;(M=v(f()))===void 0;)u();return m(),M}}function re(a,e={},t={},n="object"){ke(a,n),ke(e,"fields"),ke(t,"optFields");function o(i,r,d){let c=n==="object"?`param "${String(i)}"`:`"${n}.${String(i)}"`,g;if(!d&&r==="function")g=a[i];else try{g=q(a,i)}catch{throw new TypeError(`${c} is invalid: expected own property`)}if(d&&g===void 0)return;let m=typeof g;if(m!==r||g===null)throw new TypeError(`${c} is invalid: expected ${r}, got ${m}`)}let l=(i,r)=>Object.entries(i).forEach(([d,c])=>o(d,c,r));l(e,!1),l(t,!0)}var G=BigInt(0),R=BigInt(1),ve=BigInt(2),dt=BigInt(3),ea=BigInt(4),ct=BigInt(5),dr=BigInt(7),ut=BigInt(8),cr=BigInt(9),ur=BigInt(15),gt=BigInt(16),gr=BigInt("0x10000000000000000");function ne(a,e){if(e<=G)throw new Error("mod: expected positive modulus, got "+e);let t=a%e;return t>=G?t:e+t}function mt(a,e,t){if(t<=R)throw new Error("pow: expected modulus > 1, got "+t);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<G)throw new Error("invalid exponent, negatives unsupported");if(e===G)return R;if(e===R)return a;let n=a%t;if(n<G&&(n+=t),e<gr){let r=R;for(;e>G;)e&R&&(r=r*n%t),n=n*n%t,e>>=R;return r}let o=[];for(;e>G;)o.push(Number(e&ur)),e>>=ea;let l=new Array(16);l[0]=R,l[1]=n;for(let r=2;r<16;r++)l[r]=l[r-1]*n%t;let i=l[o[o.length-1]];for(let r=o.length-2;r>=0;r--){i=i*i%t,i=i*i%t,i=i*i%t,i=i*i%t;let d=o[r];d!==0&&(i=i*l[d]%t)}return i}function ae(a,e,t){if(t<=R)throw new Error("pow2: expected modulus > 1, got "+t);if(e<G)throw new Error("pow2: expected non-negative exponent, got "+e);let n=a;for(;e-- >G;)n*=n,n%=t;return n}function it(a,e){if(a===G)throw new Error("invert: expected non-zero number");if(e<=R)throw new Error("invert: expected modulus > 1, got "+e);let t=ne(a,e),n=e,o=G,l=R;for(;t!==G;){let r=n/t,d=n-t*r,c=o-l*r;n=t,t=d,o=l,l=c}if(n!==R)throw new Error("invert: does not exist");return ne(o,e)}function ht(a,e){if(e<=R)throw new Error("invertCt: expected prime modulus > 1, got "+e);let t=ne(a,e);if(t===G)throw new Error("invertCt: expected non-zero number");let n=mt(t,e-ve,e);if(ne(t*n,e)!==R)throw new Error("invertCt: does not exist");return n}function na(a,e,t){let n=a;if(!n.eql(n.sqr(e),t))throw new Error("Cannot find square root")}function aa(a,e){if((a&R)===G)throw new Error(e+": expected odd modulus, got "+a)}function pt(a,e){let t=a,n=(t.ORDER+R)/ea,o=t.pow(e,n);return na(t,o,e),o}function mr(a,e){let t=a,n=(t.ORDER-ct)/ut,o=t.mul(e,ve),l=t.pow(o,n),i=t.mul(e,l),r=t.mul(t.mul(i,ve),l),d=t.mul(i,t.sub(r,t.ONE));return na(t,d,e),d}function hr(a){let e=De(a),t=ft(a),n=t(e,e.neg(e.ONE)),o=t(e,n),l=t(e,e.neg(n)),i=(a+dr)/gt;return((r,d)=>{let c=r,g=c.pow(d,i),m=c.mul(g,n),s=c.mul(g,o),u=c.mul(g,l),f=c.eql(c.sqr(m),d),y=c.eql(c.sqr(s),d);g=c.cmov(g,m,f),m=c.cmov(u,s,y);let T=c.eql(c.sqr(m),d),v=c.cmov(g,m,T);return na(c,v,d),v})}function ft(a){if(a<dt)throw new Error("sqrt is not defined for small field");aa(a,"tonelliShanks");let e=a-R,t=0;for(;e%ve===G;)e/=ve,t++;let n=ve,o=De(a);for(;st(o,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return pt;let l=o.pow(n,e),i=(e+R)/ve;return function(d,c){let g=d;if(g.is0(c))return c;if(st(g,c)!==1)throw new Error("Cannot find square root");let m=t,s=g.mul(g.ONE,l),u=g.pow(c,e),f=g.pow(c,i);for(;!g.eql(u,g.ONE);){if(g.is0(u))throw new Error("Cannot find square root: probably non-prime P");let y=1,T=g.sqr(u);for(;!g.eql(T,g.ONE);)if(y++,T=g.sqr(T),y===m)throw new Error("Cannot find square root");let v=R<<BigInt(m-y-1),M=g.pow(s,v);m=y,s=g.sqr(M),u=g.mul(u,s),f=g.mul(f,M)}return f}}function pr(a){return aa(a,"Fp.sqrt"),a%ea===dt?pt:a%ut===ct?mr:a%gt===cr?hr(a):ft(a)}var fr=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function je(a){if(ke(a,"field"),typeof a.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof a.ORDER);Ze(a.BYTES,"BYTES"),Ze(a.BITS,"BITS");for(let e of fr)Le(a[e],"field."+e);if(a.BYTES<1||a.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(a.ORDER<=R)throw new Error("invalid field: expected ORDER > 1, got "+a.ORDER);return a}function ta(a,e,t=!1){je(a),bn(e,"nums"),ee(t,"passZero");let n=a,o=new Array(e.length).fill(t?n.ZERO:void 0),l=e.reduce((r,d,c)=>n.is0(d)?r:(o[c]=r,n.mul(r,d)),n.ONE),i=n.inv(l);return e.reduceRight((r,d,c)=>n.is0(d)?r:(o[c]=n.mul(r,o[c]),n.mul(r,d)),i),o}function st(a,e){je(a);let t=a;aa(t.ORDER,"FpLegendre");let n=(t.ORDER-R)/ve,o=t.pow(e,n),l=t.eql(o,t.ONE),i=t.eql(o,t.ZERO),r=t.eql(o,t.neg(t.ONE));if(!l&&!i&&!r)throw new Error("invalid Legendre symbol result");return l?1:i?0:-1}function br(a,e){if(e!==void 0&&we(e),a<=G)throw new Error("invalid n length: expected positive n, got "+a);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let t=Re(a);if(e!==void 0&&e<t)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${t})`);let n=e!==void 0?e:t,o=Math.ceil(n/8);return{nBitLength:n,nByteLength:o}}var lt=new WeakMap,Tn=class{ORDER;BITS;BYTES;isLE;ZERO=G;ONE=R;_lengths;_mod;constructor(e,t={}){if(e<=R)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,re(t,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let o=q(t,"BITS"),l=q(t,"sqrt"),i=q(t,"isLE"),r=q(t,"allowedLengths"),d=q(t,"modFromBytes");typeof o=="number"&&(n=o),typeof l=="function"&&Object.defineProperty(this,"sqrt",{value:l,enumerable:!0}),typeof i=="boolean"&&(this.isLE=i),r&&(this._lengths=Object.freeze(r.slice())),typeof d=="boolean"&&(this._mod=d);let{nBitLength:c,nByteLength:g}=br(e,n);if(g>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=c,this.BYTES=g,Object.freeze(this)}create(e){return ne(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return G<=e&&e<this.ORDER}is0(e){return e===G}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&R)===R}neg(e){return ne(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return ne(e*e,this.ORDER)}add(e,t){return ne(e+t,this.ORDER)}sub(e,t){return ne(e-t,this.ORDER)}mul(e,t){return ne(e*t,this.ORDER)}pow(e,t){return mt(e,t,this.ORDER)}div(e,t){return ne(e*it(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return it(e,this.ORDER)}sqrt(e){let t=lt.get(this);return t||lt.set(this,t=pr(this.ORDER)),t(this,e)}toBytes(e){return this.isLE?$n(e,this.BYTES):vn(e,this.BYTES)}fromBytes(e,t=!1){F(e),ee(t,"skipValidation");let{_lengths:n,BYTES:o,isLE:l,ORDER:i,_mod:r}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>o)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let c=new Uint8Array(o);c.set(e,l?0:c.length-e.length),e=c}if(e.length!==o)throw new Error("Field.fromBytes: expected "+o+" bytes, got "+e.length);let d=l?Zn(e):de(e);if(r&&(d=ne(d,i)),!t&&!this.isValid(d))throw new Error("invalid field element: outside of range 0..ORDER");return d}invertBatch(e){return ta(this,e,!0)}cmov(e,t,n){return ee(n,"condition"),n?t:e}};function De(a,e={}){return Object.freeze(Tn.prototype),new Tn(a,e)}function bt(a){if(typeof a!="bigint")throw new Error("field order must be bigint");if(a<=R)throw new Error("field order must be greater than 1");let e=Re(a-R);return Math.ceil(e/8)}function Cn(a){let e=bt(a);return e+Math.ceil(e/2)}function Hn(a,e,t=!1){F(a),ee(t,"isLE");let n=a.length,o=bt(e),l=Math.max(Cn(e),16);if(n<l||n>1024)throw new Error("expected "+l+"-1024 bytes of input, got "+n);let i=t?Zn(a):de(a),r=ne(i,e-R)+R;return t?$n(r,o):vn(r,o)}var ia=BigInt(0),Qe=BigInt(1),kr=BigInt(4),oa=16,kt=128,yr=5,yt=2**31;function Pe(a){let e=a;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof a);Le(e.fromAffine,"Point.fromAffine"),Le(e.fromBytes,"Point.fromBytes"),Le(e.fromHex,"Point.fromHex"),ke(e.BASE,"Point.BASE"),ke(e.ZERO,"Point.ZERO"),je(e.Fp),je(e.Fn)}function vt(a,e){Pe(a),Tt(e,a);let t=ta(a.Fp,e.map(n=>n.Z));return e.map((n,o)=>a.fromAffine(n.toAffine(t[o])))}function wr(a,e,t=1){if(we(a,"windowSize"),a<t||a>e)throw new RangeError("invalid window size, expected ["+t+".."+e+"], got W="+a)}function vr(a,e){let t=a*(4*e+128);if(t>yt)throw new RangeError("invalid window size: table would need ~"+Math.ceil(t/2**20)+" MiB, max "+yt/2**20+" MiB")}function sa(a,e){if(a!==void 0){Le(a,"randomBytes");try{let t=a(e);if(!ze(t)||t.length!==e)return}catch{return}return a}}function Tt(a,e){bn(a,"points"),a.forEach((t,n)=>{if(!(t instanceof e))throw new Error("invalid point at index "+n)})}function Tr(a,e,t){if(!Array.isArray(a))throw new Error("array of scalars expected");a.forEach((n,o)=>{if(!(t===void 0?e.isValid(n):ye(n)&&n<t))throw new Error("invalid scalar at index "+o)})}var Ct=new WeakMap;function ra(a){return Ct.get(a)||1}function Cr(a,e){let t=a.double(),n=[a];for(let o=1;o<e;o++)n.push(n[o-1].add(t));return n}function Hr(a,e){let t=2**e,n=t/2,o=BigInt(t-1),l=[];for(;a>ia;){let i=0;a&Qe&&(i=Number(a&o),i>=n&&(i-=t),a-=BigInt(i)),l.push(i),a>>=Qe}return l}function xr(a,e,t){let n=2**e,o=n/2,l=BigInt(n-1),i=BigInt(e),r=[];for(let d=0;d<t;d++){let c=Number(a&l);a>>=i,c>o&&(c-=n,a+=Qe),r.push(c)}if(a!==ia)throw new Error("invalid wnaf");return r}function Lr(a,e,t){let n=0;for(let l of t)n=Math.max(n,l.length);let o=a;for(let l=n-1;l>=0;l--){l!==n-1&&(o=o.double());for(let i=0;i<t.length;i++){let r=t[i][l];if(r){let d=e[i][Math.abs(r)-1>>1];o=o.add(r<0?d.negate():d)}}}return o}var xn=class{Point;BASE;ZERO;randomBytes;wnafPrecomputes=new WeakMap;baseCanBeBlinded;bits;constructor(e,t){Pe(e),this.randomBytes=sa(t,oa),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,t,n){let o=Math.ceil(n/t)+1,l=2**(t-1),i=[],r=e;for(let d=0;d<o;d++){let c=r;for(let g=0;g<l;g++)i.push(c),c=c.add(r);r=i[i.length-1].double()}return{W:t,bits:n,windows:o,comp:i}}wnafCachedCT(e,t){let{W:n,windows:o,comp:l}=e,i=2**(n-1),r=xr(t,n,o),d=this.ZERO,c=this.BASE;for(let g=0;g<o;g++){let m=r[g],s=g*i,u=Math.abs(m)-1,f=l[s];for(let T=1;T<i;T++)f=T===u?l[s+T]:f;let y=f.negate();m===0?c=c.add(l[s]):d=d.add(m<0?y:f)}return{p:d,f:c}}getWnafPrecomputes(e,t,n,o){let l=this.wnafPrecomputes.get(t),i=l?.find(r=>r.W===e&&r.bits===n);return i||(i=this.buildWnafTable(t,e,n),typeof o=="function"&&(i={...i,comp:o(i.comp)}),l||(l=[],this.wnafPrecomputes.set(t,l)),l.push(i)),i}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,t){if(this.assertPoint(e),!Xn(t,Qe,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,t,n,o){let l=ra(e);return l===1?this.fixedWindowCT(e,t,n):this.wnafCachedCT(this.getWnafPrecomputes(l,e,n,o),t)}mulCT(e,t,n){return this.validateMulInput(e,t),this.runCT(e,t,this.bits,n)}mulCTBlinded(e,t,n){if(this.validateMulInput(e,t),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let o=this.Point.Fn.BITS+kt,l=this.randomBytes(oa);if(!ze(l)||l.length!==oa)throw new Error("randomBytes returned invalid byte array");l[0]=l[0]&63|128;let i=t+de(l)*this.Point.Fn.ORDER;return this.runCT(e,i,o,n)}fixedWindowCT(e,t,n){let o=yr,l=1<<o,i=Xe(o),r=new Array(l);r[0]=this.ZERO;for(let g=1;g<l;g++)r[g]=r[g-1].add(e);let d=Math.ceil(n/o),c=this.ZERO;for(let g=d-1;g>=0;g--){if(g!==d-1)for(let u=0;u<o;u++)c=c.double();let m=Number(t>>BigInt(g*o)&i),s=r[0];for(let u=1;u<l;u++)s=u===m?r[u]:s;c=c.add(s)}return{p:c,f:c}}shouldBlind(e,t){return this.randomBytes===void 0?!1:t===Qe?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,t,n,o){return this.shouldBlind(e,n)?this.mulCTBlinded(e,t,o):this.mulCT(e,t,o)}mulUnsafe(e,t,n){if(this.assertPoint(e),!ye(t))throw new Error("invalid scalar");let o=ra(e);if(o===1||t>=this.Point.Fn.ORDER)return Ln(this.Point,[e],[t],!0);let l=this.getWnafPrecomputes(o,e,this.bits,n);return this.wnafCachedCT(l,t).p}setWindowSize(e,t){this.assertPoint(e),wr(t,this.bits);let n=Math.ceil((this.bits+kt)/t)+1;vr(n*2**(t-1),this.Point.Fp.BYTES),Ct.set(e,t),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return ra(e)!==1}};function Ln(a,e,t,n=!1){if(Pe(a),Tt(e,a),ee(n,"allowOversized"),Tr(t,a.Fn,n?a.Fn.ORDER**kr:void 0),e.length!==t.length)throw new Error("arrays of points and scalars must have equal length");let o=e.map(i=>Cr(i,4)),l=t.map(i=>Hr(i,4));return Lr(a.ZERO,o,l)}function wt(a,e,t){if(e){if(e.ORDER!==a)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return je(e),e}else return De(a,{isLE:t})}function Ht(a,e,t={},n){if(a!=="weierstrass"&&a!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=a==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${a} CURVE object`);re(t);let o=a==="weierstrass"?"b":"d",l={};for(let d of["p","n","h","Gx","Gy","a",o]){let c=q(e,d);c!==void 0&&(l[d]=c)}for(let d of["p","n","h"]){let c=l[d];if(!(ye(c)&&c!==ia))throw new Error(`CURVE.${d} must be positive bigint`)}let i=wt(l.p,q(t,"Fp"),n),r=wt(l.n,q(t,"Fn"),n);for(let d of["Gx","Gy","a",o])if(!i.isValid(l[d]))throw new Error(`CURVE.${d} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...l}),{CURVE:e,Fp:i,Fn:r}}function xt(a,e){return function(n){let o=a(n);return{secretKey:o,publicKey:e(o)}}}var Mn=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,t){if(cn(e),le(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,o=new Uint8Array(n),l,i;try{if(t.length>n){let r=e.create();try{l=new Uint8Array(dn(r.outputLen)),r.update(t).digestInto(l)}finally{r.destroy()}}o.set(l??t);for(let r=0;r<o.length;r++)o[r]^=54;this.iHash.update(o),this.oHash=i=e.create();for(let r=0;r<o.length;r++)o[r]^=106;i.update(o)}catch(r){throw this.iHash.destroy(),i?.destroy(),r}finally{We(o),l&&We(l)}}update(e){return xe(this),this.iHash.update(e),this}digestInto(e){xe(this),un(e,this),this.finished=!0;let t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){return xe(this),Za(this)}_cloneInto(e){let t=e;e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:n,iHash:o,finished:l,destroyed:i,blockLen:r,outputLen:d,canXOF:c}=this;return e=e,e.finished=l,e.destroyed=i,e.blockLen=r,e.outputLen=d,e.canXOF=c,e.oHash=n._cloneInto(t?.oHash),e.iHash=o._cloneInto(t?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Lt=(()=>{let a=((e,t,n)=>Ja(new Mn(e,t),n));return a.create=(e,t)=>new Mn(e,t),a})();var Mr=BigInt(0),la=class extends Error{constructor(e=""){super(e)}},he={Err:la,_tlv:{encode:(a,e)=>{let{Err:t}=he;if(Ze(a,"tag"),a<0||a>255)throw new t("tlv.encode: wrong tag");if(tt(e,"data"),e.length&1)throw new t("tlv.encode: unpadded data");let n=e.length/2,o=$e(n);if(o.length/2&128)throw new t("tlv.encode: long form length too big");let l=n>127?$e(o.length/2|128):"";return $e(a)+l+o+e},decode(a,e){let{Err:t}=he;e=F(e,void 0,"DER data");let n=0;if(a<0||a>255)throw new t("tlv.decode: wrong tag");if(e.length<2||e[n++]!==a)throw new t("tlv.decode: wrong tlv");let o=e[n++],l=!!(o&128),i=0;if(!l)i=o;else{let d=o&127;if(!d)throw new t("tlv.decode(long): indefinite length not supported");if(d>4)throw new t("tlv.decode(long): byte length is too big");let c=e.subarray(n,n+d);if(c.length!==d)throw new t("tlv.decode: length bytes not complete");if(c[0]===0)throw new t("tlv.decode(long): zero leftmost byte");for(let g of c)i=i<<8|g;if(n+=d,i<128)throw new t("tlv.decode(long): not minimal encoding")}let r=e.subarray(n,n+i);if(r.length!==i)throw new t("tlv.decode: wrong value length");return{v:r,l:e.subarray(n+i)}}},_int:{encode(a){let{Err:e}=he;if(wn(a),a<Mr)throw new e("integer: negative integers are not allowed");let t=$e(a);if(Number.parseInt(t[0],16)&8&&(t="00"+t),t.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return t},decode(a){let{Err:e}=he;if(a.length<1)throw new e("invalid signature integer: empty");if(a[0]&128)throw new e("invalid signature integer: negative");if(a.length>1&&a[0]===0&&!(a[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return de(a)}},toSig(a,e){let{Err:t,_int:n,_tlv:o}=he;if(e!==void 0&&(we(e,"maxScalarBytes"),e<1))throw new t("invalid signature: maxScalarBytes must be positive");let l=F(a,void 0,"signature"),{v:i,l:r}=o.decode(48,l);if(r.length)throw new t("invalid signature: left bytes after parsing");let{v:d,l:c}=o.decode(2,i),{v:g,l:m}=o.decode(2,c);if(m.length)throw new t("invalid signature: left bytes after parsing");if(e!==void 0&&(d.length>e||g.length>e))throw new t("invalid signature: integer too large");return{r:n.decode(d),s:n.decode(g)}},hexFromSig(a){let{_tlv:e,_int:t}=he;re(a,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,t.encode(a.r)),o=e.encode(2,t.encode(a.s)),l=n+o;return e.encode(48,l)}},Nn=(Object.freeze(he._tlv),Object.freeze(he._int),Object.freeze(he));var Mt=(a,e)=>(a+(a>=0?e:-e)/Nt)/e;function Nr(a,e,t){Qn("scalar",a,pe,t);let[[n,o],[l,i]]=e,r=Mt(i*a,t),d=Mt(-o*a,t),c=a-r*n-d*l,g=-r*o-d*i,m=c<pe,s=g<pe;m&&(c=-c),s&&(g=-g);let u=Xe(Math.ceil(Re(t)/2))+Me;if(c<pe||c>=u||g<pe||g>=u)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:m,k1:c,k2neg:s,k2:g}}function ca(a){if(typeof a!="string")throw new TypeError("Signature format must be a string, got type="+typeof a);if(!["compact","recovered","der"].includes(a))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return a}function da(a,e){re(a);let t={};for(let n of Object.keys(e)){let o=q(a,n);t[n]=o===void 0?e[n]:o}return ee(t.lowS,"lowS"),ee(t.prehash,"prehash"),t.format!==void 0&&ca(t.format),t}var pe=BigInt(0),Me=BigInt(1),Nt=BigInt(2),On=BigInt(3),Or=BigInt(4);function Ot(a,e={}){let t=Ht("weierstrass",a,e),n=t.Fp,o=t.Fn,l=t.CURVE,{h:i,n:r}=l;re(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let d=q(e,"endo"),c=q(e,"allowInfinityPoint"),g=q(e,"clearCofactor"),m=q(e,"isTorsionFree"),s=q(e,"fromBytes"),u=q(e,"toBytes"),f=q(e,"randomBytes")??yn,y;if(d){let w=q(d,"beta"),h=q(d,"basises");if(!n.is0(l.a)||typeof w!="bigint"||!Array.isArray(h))throw new Error('invalid endo: expected "beta": bigint and "basises": array');y={beta:w,basises:h.map(p=>[...p])}}let T=At(n,o);function v(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function M(w,h,p){if(h.is0()){if(!c)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:k,y:C}=h.toAffine(),H=n.toBytes(k);if(ee(p,"isCompressed"),p){v();let x=!n.isOdd(C);return me(Et(x),H)}else return me(Uint8Array.of(4),H,n.toBytes(C))}function ce(w){F(w,void 0,"Point");let{publicKey:h,publicKeyUncompressed:p}=T,k=w.length,C=w[0],H=w.subarray(1);if(c&&k===1&&C===0)return{x:n.ZERO,y:n.ZERO};if(k===h&&(C===2||C===3)){let x=n.fromBytes(H);if(!n.isValid(x))throw new RangeError("bad point: is not on curve, wrong x");let O=$(x),L;try{L=n.sqrt(O)}catch(E){let D=E instanceof Error?": "+E.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+D)}if(n.is0(L))throw new RangeError("bad point: y=0");v();let z=n.isOdd(L);return(C&1)===1!==z&&(L=n.neg(L)),{x,y:L}}else if(k===p&&C===4){let x=n.BYTES,O=n.fromBytes(H.subarray(0,x)),L=n.fromBytes(H.subarray(x,x*2));if(!Ke(O,L))throw new RangeError("bad point: is not on curve");if(n.is0(L))throw new RangeError("bad point: y=0");return{x:O,y:L}}else throw new RangeError(`bad point: got length ${k}, expected compressed=${h} or uncompressed=${p}`)}let fe=u===void 0?M:u,Oe=s===void 0?ce:s,ue=n.mul(l.b,On),ie=n.is0(l.a)?w=>n.ZERO:w=>n.mul(l.a,w),_e=n.eql(l.a,n.neg(n.mul(n.ONE,On))),He=l.b;function $(w){let h=n.sqr(w),p=n.mul(h,w);return n.add(n.add(p,n.mul(w,l.a)),l.b)}function Ke(w,h){let p=n.sqr(h),k=$(w);return n.eql(p,k)}if(!Ke(l.Gx,l.Gy))throw new Error("bad curve params: generator point");let Ve=n.mul(n.pow(l.a,On),Or),In=n.mul(n.sqr(l.b),BigInt(27));if(n.is0(n.add(Ve,In)))throw new Error("bad curve params: a or b");function Ee(w,h,p=!1){if(!n.isValid(h)||p&&n.is0(h))throw new RangeError(`bad point coordinate ${w}`);return typeof h=="object"&&h!==null?n.create(h):h}function be(w){if(!(w instanceof S))throw new Error("Weierstrass Point expected")}function Bn(w){if(!y||!y.basises)throw new Error("no endo");return Nr(w,y.basises,o.ORDER)}function Ue(w,h,p,k){if(!o.isValid(k))throw new RangeError("invalid scalar: out of range");if(y){let{k1neg:C,k1:H,k2neg:x,k2:O}=Bn(k),L=new S(n.mul(p.X,y.beta),p.Y,p.Z);w.push(C?p.negate():p,x?L.negate():L),h.push(H,O)}else w.push(p),h.push(k)}let Ae=new WeakSet;class S{static BASE=new S(l.Gx,l.Gy,n.ONE);static ZERO=new S(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=o;X;Y;Z;constructor(h,p,k){this.X=Ee("x",h),this.Y=Ee("y",p,!0),this.Z=Ee("z",k),Object.freeze(this)}static CURVE(){return l}static fromAffine(h){let{x:p,y:k}=h||{};if(!h||!n.isValid(p)||!n.isValid(k))throw new Error("invalid affine point");if(h instanceof S)throw new Error("projective point not allowed");return n.is0(p)&&n.is0(k)?S.ZERO:new S(p,k,n.ONE)}static fromBytes(h){let p=S.fromAffine(Oe(F(h,void 0,"point")));return p.assertValidity(),p}static fromHex(h){return S.fromBytes(kn(h))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(h=6,p=!0){return ee(p,"isLazy"),ge.setWindowSize(this,h),p||this.multiply(On),this}assertValidity(){let h=this;if(h.is0()){if(c&&n.is0(h.X)&&n.is0(h.Z))return;throw new RangeError("bad point: ZERO")}if(Ae.has(h))return;let{X:p,Y:k,Z:C}=h,H=n.sqr(C),x=n.mul(n.sqr(k),C),O=n.mul(n.sqr(p),p),L=n.add(n.add(O,ie(n.mul(p,H))),n.mul(l.b,n.mul(H,C)));if(!n.eql(x,L))throw new RangeError("bad point: equation left != right");if(!h.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");Ae.add(h)}hasEvenY(){let{y:h}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(h)}equals(h){be(h);let{X:p,Y:k,Z:C}=this,{X:H,Y:x,Z:O}=h,L=n.eql(n.mul(p,O),n.mul(H,C)),z=n.eql(n.mul(k,O),n.mul(x,C));return L&&z}negate(){return new S(this.X,n.neg(this.Y),this.Z)}double(){let{X:h,Y:p,Z:k}=this;if(_e){let E=n.sqr(h),D=n.sqr(p),j=n.sqr(k),P=n.mul(h,p);P=n.addN(P,P);let N=n.mul(h,k);N=n.addN(N,N);let I=n.mul(He,j);I=n.subN(I,N);let B=n.addN(I,I);return I=n.addN(B,I),B=n.subN(D,I),I=n.addN(D,I),I=n.mul(B,I),B=n.mul(B,P),P=n.addN(j,j),j=n.addN(j,P),N=n.mul(He,N),N=n.subN(N,j),N=n.subN(N,E),P=n.addN(N,N),N=n.addN(N,P),P=n.addN(E,E),E=n.addN(P,E),E=n.subN(E,j),E=n.mul(E,N),I=n.add(I,E),E=n.mul(p,k),E=n.addN(E,E),N=n.mul(E,N),B=n.sub(B,N),N=n.mul(E,D),N=n.add(N,N),N=n.add(N,N),new S(B,I,N)}let C=n.ZERO,H=n.ZERO,x=n.ZERO,O=n.mul(h,h),L=n.mul(p,p),z=n.mul(k,k),A=n.mul(h,p);return A=n.add(A,A),x=n.mul(h,k),x=n.add(x,x),C=ie(x),H=n.mul(ue,z),H=n.add(C,H),C=n.sub(L,H),H=n.add(L,H),H=n.mul(C,H),C=n.mul(A,C),x=n.mul(ue,x),z=ie(z),A=n.sub(O,z),A=ie(A),A=n.add(A,x),x=n.add(O,O),O=n.add(x,O),O=n.add(O,z),O=n.mul(O,A),H=n.add(H,O),z=n.mul(p,k),z=n.add(z,z),O=n.mul(z,A),C=n.sub(C,O),x=n.mul(z,L),x=n.add(x,x),x=n.add(x,x),new S(C,H,x)}add(h){be(h);let{X:p,Y:k,Z:C}=this,{X:H,Y:x,Z:O}=h;if(_e){let B=n.mul(p,H),Y=n.mul(k,x),X=n.mul(C,O),te=n.addN(p,k),oe=n.addN(H,x);te=n.mul(te,oe),oe=n.addN(B,Y),te=n.subN(te,oe),oe=n.addN(k,C);let _=n.addN(x,O);oe=n.mul(oe,_),_=n.addN(Y,X),oe=n.subN(oe,_),_=n.addN(p,C);let K=n.addN(H,O);_=n.mul(_,K),K=n.addN(B,X),K=n.subN(_,K);let se=n.mul(He,X);return _=n.subN(K,se),se=n.addN(_,_),_=n.addN(_,se),se=n.subN(Y,_),_=n.addN(Y,_),K=n.mul(He,K),Y=n.addN(X,X),X=n.addN(Y,X),K=n.subN(K,X),K=n.subN(K,B),Y=n.addN(K,K),K=n.addN(Y,K),Y=n.addN(B,B),B=n.addN(Y,B),B=n.subN(B,X),Y=n.mul(oe,K),X=n.mul(B,K),K=n.mul(_,se),K=n.add(K,X),_=n.mul(te,_),_=n.sub(_,Y),se=n.mul(oe,se),Y=n.mul(te,B),se=n.add(se,Y),new S(_,K,se)}let L=n.ZERO,z=n.ZERO,A=n.ZERO,E=n.mul(p,H),D=n.mul(k,x),j=n.mul(C,O),P=n.add(p,k),N=n.add(H,x);P=n.mul(P,N),N=n.add(E,D),P=n.sub(P,N),N=n.add(p,C);let I=n.add(H,O);return N=n.mul(N,I),I=n.add(E,j),N=n.sub(N,I),I=n.add(k,C),L=n.add(x,O),I=n.mul(I,L),L=n.add(D,j),I=n.sub(I,L),A=ie(N),L=n.mul(ue,j),A=n.add(L,A),L=n.sub(D,A),A=n.add(D,A),z=n.mul(L,A),D=n.add(E,E),D=n.add(D,E),j=ie(j),N=n.mul(ue,N),D=n.add(D,j),j=n.sub(E,j),j=ie(j),N=n.add(N,j),E=n.mul(D,N),z=n.add(z,E),E=n.mul(I,N),L=n.mul(P,L),L=n.sub(L,E),E=n.mul(P,D),A=n.mul(I,A),A=n.add(A,E),new S(L,z,A)}subtract(h){return be(h),this.add(h.negate())}is0(){return this.equals(S.ZERO)}multiply(h){if(!o.isValidNot0(h))throw new RangeError("invalid scalar: out of range");let{p,f:k}=ge.mulSecret(this,h,i,Ie);return Ie([p,k])[0]}multiplyUnsafe(h){let p=this,k=h;if(!o.isValid(k))throw new RangeError("invalid scalar: out of range");if(k===pe||p.is0())return S.ZERO;if(k===Me)return p;if(ge.hasWindowSize(this))return ge.mulUnsafe(p,k,Ie);let C=[],H=[];return Ue(C,H,p,k),Ln(S,C,H)}mulAddUnsafe(h,p,k){be(p);let C=[],H=[];return Ue(C,H,this,h),Ue(C,H,p,k),Ln(S,C,H)}toAffine(h){let p=this,k=h;if(k!=null&&!n.isValid(k))throw new RangeError('"invertedZ" expected valid field element');let{X:C,Y:H,Z:x}=p;if(n.eql(x,n.ONE))return{x:C,y:H};let O=p.is0();k==null&&(k=O?n.ONE:n.inv(x));let L=n.mul(C,k),z=n.mul(H,k),A=n.mul(x,k);if(O)return{x:n.ZERO,y:n.ZERO};if(!n.eql(A,n.ONE))throw new Error("invZ was invalid");return{x:L,y:z}}isTorsionFree(){return i===Me?!0:m?m(S,this):ge.mulUnsafe(this,r).is0()}clearCofactor(){return i===Me?this:g?g(S,this):i<o.ORDER?this.multiplyUnsafe(i):ge.mulUnsafe(this,i,Ie)}isSmallOrder(){return i===Me?this.is0():this.clearCofactor().is0()}toBytes(h=!0){return ee(h,"isCompressed"),this.assertValidity(),fe(S,this,h)}toHex(h=!0){return Jn(this.toBytes(h))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let Ie=w=>vt(S,w),ge=new xn(S,f);return ge.bits>=6&&S.BASE.precompute(6),Object.freeze(S.prototype),Object.freeze(S),S}function Et(a){return Uint8Array.of(a?2:3)}function At(a,e){return{secretKey:e.BYTES,publicKey:1+a.BYTES,publicKeyUncompressed:1+2*a.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Er(a,e={}){Pe(a),re(e,{},{randomBytes:"function"});let{Fn:t}=a,n=q(e,"randomBytes")??yn,o=Object.assign(At(a.Fp,t),{seed:Math.max(Cn(t.ORDER),16)});function l(u){try{let f=t.fromBytes(u);return t.isValidNot0(f)}catch{return!1}}function i(u,f){let{publicKey:y,publicKeyUncompressed:T}=o;f!==void 0&&ee(f,"isCompressed");try{let v=u.length;return f===!0&&v!==y||f===!1&&v!==T?!1:!a.fromBytes(u).is0()}catch{return!1}}function r(u){return u=u===void 0?n(o.seed):u,Hn(F(u,o.seed,"seed"),t.ORDER)}function d(u,f=!0){return a.BASE.multiply(t.fromBytes(u)).toBytes(f)}function c(u){let{secretKey:f,publicKey:y,publicKeyUncompressed:T}=o,v=t._lengths;if(!ze(u))return;let M=F(u,void 0,"key").length,ce=M===y||M===T,fe=M===f||!!v?.includes(M);if(!(ce&&fe))return ce}function g(u,f,y=!0){if(c(u)===!0)throw new Error("first arg must be private key");if(c(f)===!1)throw new Error("second arg must be public key");let T=t.fromBytes(u),v=a.fromBytes(f);if(v.is0())throw new Error("invalid public key: point at infinity");return v.multiply(T).toBytes(y)}let m={isValidSecretKey:l,isValidPublicKey:i,randomSecretKey:r},s=xt(r,d);return Object.freeze(m),Object.freeze(o),Object.freeze({getPublicKey:d,getSharedSecret:g,keygen:s,Point:a,utils:m,lengths:o})}function It(a,e,t={}){Pe(a);let n=e;cn(n),re(t,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let o=Object.create(null);for(let w of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let h=q(t,w);h!==void 0&&(o[w]=h)}let l=o.randomBytes===void 0?yn:o.randomBytes,i=o.hmac===void 0?(w,h)=>Lt(n,w,h):o.hmac,{Fp:r,Fn:d}=a,{ORDER:c,BITS:g}=d,m=Cn(c),s=sa(l,m),{keygen:u,getPublicKey:f,getSharedSecret:y,utils:T,lengths:v}=Er(a,o),M={prehash:!0,lowS:typeof o.lowS=="boolean"?o.lowS:!0,format:"compact",extraEntropy:!1},ce=c*Nt+Me<r.ORDER;function fe(w){let h=c>>Me;return w>h}function Oe(w,h){if(!d.isValidNot0(h))throw new Error(`invalid signature ${w}: out of range 1..Point.Fn.ORDER`);return h}function ue(){if(!r.isOdd)throw new Error("Field doesn't support isOdd")}function ie(w,h,p){return ue(),(w===p?0:2)|Number(r.isOdd(h))}function _e(){if(ce)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function He(w,h){ca(h);let p=v.signature,k=h==="compact"?p:h==="recovered"?p+1:void 0;return F(w,k)}class ${r;s;recovery;constructor(h,p,k){if(this.r=Oe("r",h),this.s=Oe("s",p),k!=null){if(_e(),![0,1,2,3].includes(k))throw new Error("invalid recovery id");this.recovery=k}Object.freeze(this)}static fromBytes(h,p=M.format){He(h,p);let k;if(p==="der"){if(h.length>2*d.BYTES+16)throw new Nn.Err("invalid signature: DER signature too long");let{r:O,s:L}=Nn.toSig(F(h),d.BYTES+1);return new $(O,L)}p==="recovered"&&(k=h[0],p="compact",h=h.subarray(1));let C=v.signature/2,H=h.subarray(0,C),x=h.subarray(C,C*2);return new $(d.fromBytes(H),d.fromBytes(x),k)}static fromHex(h,p){return this.fromBytes(kn(h),p)}assertRecovery(){let{recovery:h}=this;if(h==null)throw new Error("invalid recovery id: must be present");return h}addRecoveryBit(h){return new $(this.r,this.s,h)}recoverPublicKey(h){let{r:p,s:k}=this,C=this.assertRecovery(),H=C===2||C===3?p+c:p;if(!r.isValid(H))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let x=r.toBytes(H),O=a.fromBytes(me(Et((C&1)===0),x)),L=d.inv(H),z=Ve(F(h,void 0,"msgHash")),A=d.create(-z*L),E=d.create(k*L),D=a.BASE.mulAddUnsafe(A,O,E);if(D.is0())throw new Error("invalid recovery: point at infinify");return D.assertValidity(),D}hasHighS(){return fe(this.s)}toBytes(h=M.format){if(ca(h),h==="der")return kn(Nn.hexFromSig(this));let{r:p,s:k}=this,C=d.toBytes(p),H=d.toBytes(k);return h==="recovered"?(_e(),me(Uint8Array.of(this.assertRecovery()),C,H)):me(C,H)}toHex(h){return Jn(this.toBytes(h))}}Object.freeze($.prototype),Object.freeze($);let Ke=o.bits2int===void 0?function(h){if(h.length>8192)throw new Error("input is too large");let p=de(h),k=h.length*8-g;return k>0?p>>BigInt(k):p}:o.bits2int,Ve=o.bits2int_modN===void 0?function(h){return d.create(Ke(h))}:o.bits2int_modN,In=Xe(g);function Ee(w){return Qn("num < 2^"+g,w,pe,In),d.toBytes(w)}function be(w,h){return F(w,void 0,"message"),h?F(n(w),void 0,"prehashed message"):w}function Bn(w,h,p){let{lowS:k,prehash:C,extraEntropy:H,format:x}=da(p,M);w=be(w,C);let O=Ve(w),L=d.fromBytes(h);if(!d.isValidNot0(L))throw new Error("invalid private key");let z=[Ee(L),Ee(O)];if(H!==!1){let j=H===!0?l(v.secretKey):H;z.push(F(j,void 0,"extraEntropy"))}let A=me(...z),E=O;function D(j){let P=Ke(j);if(!d.isValidNot0(P))return;let N=a.BASE.multiply(P).toAffine(),I=d.create(N.x);if(I===pe)return;let B;if(s!==void 0){let te=de(Hn(s(m),c)),oe=d.inv(d.mul(te,P)),_=d.mul(te,E),K=d.mul(te,L);B=d.create(oe*d.create(_+K*I))}else{let te=ht(P,c);B=d.create(te*d.create(E+I*L))}if(B===pe)return;let Y=ie(N.x,N.y,I),X=B;return k&&fe(B)&&(X=d.neg(B),Y^=1),new $(I,X,ce?void 0:Y)}return{seed:A,k2sig:D,format:x}}function Ue(w,h,p={}){let{seed:k,k2sig:C,format:H}=Bn(w,h,p);return rt(n.outputLen,d.BYTES,i)(k,C).toBytes(H)}let Ae;function S(){if(Ae!==void 0)return Ae;let w=[],h=[[a.BASE,!0],[a.BASE,!1],[a.ZERO,!0]];for(let[p,k]of h)try{let C=p.toBytes(k).length;w.includes(C)||w.push(C)}catch{}return Ae=w}function Ie(w,h,p,k={}){let{lowS:C,prehash:H,format:x}=da(k,M);p=F(p,void 0,"publicKey");let O=S();if(!O.includes(p.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${O.join(" or ")}, got length=${p.length}`);if(h=be(h,H),!ze(w)){let L=w instanceof $?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+L)}He(w,x);try{let L=$.fromBytes(w,x),z=a.fromBytes(p);if(z.is0()||C&&L.hasHighS())return!1;let{r:A,s:E}=L,D=Ve(h),j=d.inv(E),P=d.create(D*j),N=d.create(A*j),I=a.BASE.mulAddUnsafe(P,z,N);if(I.is0())return!1;let B=I.toAffine();return!(d.create(B.x)!==A||x==="recovered"&&L.recovery!==ie(B.x,B.y,A))}catch{return!1}}function ge(w,h,p={}){let{prehash:k}=da(p,M);return h=be(h,k),$.fromBytes(w,"recovered").recoverPublicKey(h).toBytes()}return Object.freeze({keygen:u,getPublicKey:f,getSharedSecret:y,utils:T,lengths:v,Point:a,sign:Ue,verify:Ie,recoverPublicKey:ge,Signature:$,hash:n})}var ga={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Ar={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Bt=BigInt(2);function Ir(a){let e=ga.p,t=BigInt(3),n=BigInt(6),o=BigInt(11),l=BigInt(22),i=BigInt(23),r=BigInt(44),d=BigInt(88),c=a*a*a%e,g=c*c*a%e,m=ae(g,t,e)*g%e,s=ae(m,t,e)*g%e,u=ae(s,Bt,e)*c%e,f=ae(u,o,e)*u%e,y=ae(f,l,e)*f%e,T=ae(y,r,e)*y%e,v=ae(T,d,e)*T%e,M=ae(v,r,e)*y%e,ce=ae(M,t,e)*g%e,fe=ae(ce,i,e)*f%e,Oe=ae(fe,n,e)*c%e,ue=ae(Oe,Bt,e);if(!ua.eql(ua.sqr(ue),a))throw new Error("Cannot find square root");return ue}var ua=De(ga.p,{sqrt:Ir}),Br=Ot(ga,{Fp:ua,endo:Ar}),St=It(Br,Je);var ma=new Int32Array(new ArrayBuffer(64)),zt=new Int32Array(32),Rt=new Int32Array(new ArrayBuffer(20)),jt=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function Sr(a,e,t){a[e]=t,a[e+1]=t>>>8,a[e+2]=t>>>16,a[e+3]=t>>>24}function ha(a,e){let t=a[0],n=t,o=a[1],l=o,i=a[2],r=i,d=a[3],c=d,g=a[4],m=g,s,u;s=(t+e[0]|0)+(o^(i^d))|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[5]|0)+(l^(r|~c))|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[1]|0)+(o^(i^d))|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[14]|0)+(l^(r|~c))|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[2]|0)+(o^(i^d))|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[7]|0)+(l^(r|~c))|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[3]|0)+(o^(i^d))|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[0]|0)+(l^(r|~c))|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[4]|0)+(o^(i^d))|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[9]|0)+(l^(r|~c))|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[5]|0)+(o^(i^d))|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[2]|0)+(l^(r|~c))|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[6]|0)+(o^(i^d))|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[11]|0)+(l^(r|~c))|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[7]|0)+(o^(i^d))|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[4]|0)+(l^(r|~c))|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[8]|0)+(o^(i^d))|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[13]|0)+(l^(r|~c))|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[9]|0)+(o^(i^d))|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[6]|0)+(l^(r|~c))|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[10]|0)+(o^(i^d))|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[15]|0)+(l^(r|~c))|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[11]|0)+(o^(i^d))|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[8]|0)+(l^(r|~c))|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[12]|0)+(o^(i^d))|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[1]|0)+(l^(r|~c))|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[13]|0)+(o^(i^d))|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[10]|0)+(l^(r|~c))|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[14]|0)+(o^(i^d))|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[3]|0)+(l^(r|~c))|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=(t+e[15]|0)+(o^(i^d))|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1352829926|0)+e[12]|0)+(l^(r|~c))|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[7]|0)+(d^o&(i^d))|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[6]|0)+(l&c|r&~c)|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[4]|0)+(d^o&(i^d))|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[11]|0)+(l&c|r&~c)|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[13]|0)+(d^o&(i^d))|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[3]|0)+(l&c|r&~c)|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[1]|0)+(d^o&(i^d))|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[7]|0)+(l&c|r&~c)|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[10]|0)+(d^o&(i^d))|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[0]|0)+(l&c|r&~c)|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[6]|0)+(d^o&(i^d))|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[13]|0)+(l&c|r&~c)|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[15]|0)+(d^o&(i^d))|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[5]|0)+(l&c|r&~c)|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[3]|0)+(d^o&(i^d))|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[10]|0)+(l&c|r&~c)|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[12]|0)+(d^o&(i^d))|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[14]|0)+(l&c|r&~c)|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[0]|0)+(d^o&(i^d))|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[15]|0)+(l&c|r&~c)|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[9]|0)+(d^o&(i^d))|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[8]|0)+(l&c|r&~c)|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[5]|0)+(d^o&(i^d))|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[12]|0)+(l&c|r&~c)|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[2]|0)+(d^o&(i^d))|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[4]|0)+(l&c|r&~c)|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[14]|0)+(d^o&(i^d))|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[9]|0)+(l&c|r&~c)|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[11]|0)+(d^o&(i^d))|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[1]|0)+(l&c|r&~c)|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1518500249|0)+e[8]|0)+(d^o&(i^d))|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1548603684|0)+e[2]|0)+(l&c|r&~c)|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[3]|0)+((o|~i)^d)|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[15]|0)+((l|~r)^c)|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[10]|0)+((o|~i)^d)|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[5]|0)+((l|~r)^c)|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[14]|0)+((o|~i)^d)|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[1]|0)+((l|~r)^c)|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[4]|0)+((o|~i)^d)|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[3]|0)+((l|~r)^c)|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[9]|0)+((o|~i)^d)|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[7]|0)+((l|~r)^c)|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[15]|0)+((o|~i)^d)|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[14]|0)+((l|~r)^c)|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[8]|0)+((o|~i)^d)|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[6]|0)+((l|~r)^c)|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[1]|0)+((o|~i)^d)|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[9]|0)+((l|~r)^c)|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[2]|0)+((o|~i)^d)|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[11]|0)+((l|~r)^c)|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[7]|0)+((o|~i)^d)|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[8]|0)+((l|~r)^c)|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[0]|0)+((o|~i)^d)|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[12]|0)+((l|~r)^c)|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[6]|0)+((o|~i)^d)|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[2]|0)+((l|~r)^c)|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[13]|0)+((o|~i)^d)|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[10]|0)+((l|~r)^c)|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[11]|0)+((o|~i)^d)|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[0]|0)+((l|~r)^c)|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[5]|0)+((o|~i)^d)|0,u=(s<<7|s>>>25)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[4]|0)+((l|~r)^c)|0,u=(s<<7|s>>>25)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+1859775393|0)+e[12]|0)+((o|~i)^d)|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+1836072691|0)+e[13]|0)+((l|~r)^c)|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[1]|0)+(o&d|i&~d)|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[8]|0)+(c^l&(r^c))|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[9]|0)+(o&d|i&~d)|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[6]|0)+(c^l&(r^c))|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[11]|0)+(o&d|i&~d)|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[4]|0)+(c^l&(r^c))|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[10]|0)+(o&d|i&~d)|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[1]|0)+(c^l&(r^c))|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[0]|0)+(o&d|i&~d)|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[3]|0)+(c^l&(r^c))|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[8]|0)+(o&d|i&~d)|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[11]|0)+(c^l&(r^c))|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[12]|0)+(o&d|i&~d)|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[15]|0)+(c^l&(r^c))|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[4]|0)+(o&d|i&~d)|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[0]|0)+(c^l&(r^c))|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[13]|0)+(o&d|i&~d)|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[5]|0)+(c^l&(r^c))|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[3]|0)+(o&d|i&~d)|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[12]|0)+(c^l&(r^c))|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[7]|0)+(o&d|i&~d)|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[2]|0)+(c^l&(r^c))|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[15]|0)+(o&d|i&~d)|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[13]|0)+(c^l&(r^c))|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[14]|0)+(o&d|i&~d)|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[9]|0)+(c^l&(r^c))|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[5]|0)+(o&d|i&~d)|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[7]|0)+(c^l&(r^c))|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[6]|0)+(o&d|i&~d)|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[10]|0)+(c^l&(r^c))|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1894007588|0)+e[2]|0)+(o&d|i&~d)|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=((n+2053994217|0)+e[14]|0)+(c^l&(r^c))|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[4]|0)+(o^(i|~d))|0,u=(s<<9|s>>>23)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[12]|0)+(l^(r^c))|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[0]|0)+(o^(i|~d))|0,u=(s<<15|s>>>17)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[15]|0)+(l^(r^c))|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[5]|0)+(o^(i|~d))|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[10]|0)+(l^(r^c))|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[9]|0)+(o^(i|~d))|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[4]|0)+(l^(r^c))|0,u=(s<<9|s>>>23)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[7]|0)+(o^(i|~d))|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[1]|0)+(l^(r^c))|0,u=(s<<12|s>>>20)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[12]|0)+(o^(i|~d))|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[5]|0)+(l^(r^c))|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[2]|0)+(o^(i|~d))|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[8]|0)+(l^(r^c))|0,u=(s<<14|s>>>18)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[10]|0)+(o^(i|~d))|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[7]|0)+(l^(r^c))|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[14]|0)+(o^(i|~d))|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[6]|0)+(l^(r^c))|0,u=(s<<8|s>>>24)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[1]|0)+(o^(i|~d))|0,u=(s<<12|s>>>20)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[2]|0)+(l^(r^c))|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[3]|0)+(o^(i|~d))|0,u=(s<<13|s>>>19)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[13]|0)+(l^(r^c))|0,u=(s<<6|s>>>26)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[8]|0)+(o^(i|~d))|0,u=(s<<14|s>>>18)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[14]|0)+(l^(r^c))|0,u=(s<<5|s>>>27)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[11]|0)+(o^(i|~d))|0,u=(s<<11|s>>>21)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[0]|0)+(l^(r^c))|0,u=(s<<15|s>>>17)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[6]|0)+(o^(i|~d))|0,u=(s<<8|s>>>24)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[3]|0)+(l^(r^c))|0,u=(s<<13|s>>>19)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[15]|0)+(o^(i|~d))|0,u=(s<<5|s>>>27)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[9]|0)+(l^(r^c))|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,s=((t+-1454113458|0)+e[13]|0)+(o^(i|~d))|0,u=(s<<6|s>>>26)+g|0,t=g,g=d,d=i<<10|i>>>22,i=o,o=u,s=(n+e[11]|0)+(l^(r^c))|0,u=(s<<11|s>>>21)+m|0,n=m,m=c,c=r<<10|r>>>22,r=l,l=u,u=(a[1]+i|0)+c|0,a[1]=(a[2]+d|0)+m|0,a[2]=(a[3]+g|0)+n|0,a[3]=(a[4]+t|0)+l|0,a[4]=(a[0]+o|0)+r|0,a[0]=u}function zr(a,e,t,n){let o=0;for(;o+4<=e;o+=4)t[o>>>2]=a[o]|a[o+1]<<8|a[o+2]<<16|a[o+3]<<24;let l=0,i=0;for(;o<e;o++,i+=8)l|=a[o]<<i;t[o>>>2]=l|128<<i;let r=e>55;if(t[r?30:14]=e*8,n.set(jt),ha(n,t),r){for(let c=0;c<16;c++)t[c]=t[c+16];ha(n,t)}let d=new Uint8Array(20);for(let c=0;c<5;c++)Sr(d,4*c,n[c]);return d}function Rr(a,e){try{return zr(a,e,zt,Rt)}finally{let t=e>55?32:16;for(let n=0;n<t;n++)zt[n]=0;for(let n=0;n<5;n++)Rt[n]=0}}var pa=class extends Se{S=jt.slice();constructor(){super(64,20,8,!0)}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let n=0;n<16;n++,t+=4)ma[n]=e.getInt32(t,!0);ha(this.S,ma)}roundClean(){for(let e=0;e<16;e++)ma[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<5;e++)this.S[e]=0}},jr=hn(()=>new pa);function Dr(a){return mn(a,119,Rr)}var Dt=Dr(jr);var ba=Va(Je),fa=41,Pr=100,qr=169;var Pt=a=>ja(a,Da),_r=a=>Dt(Je(a)),Kr=a=>Array.from(a,e=>e.toString(16).padStart(2,"0")).join(""),Vr=a=>{let e=new Uint8Array(21);return e[0]=fa,e.set(_r(a),1),ba.encode(e)};function en(a){try{let e=ba.decode(String(a).trim());return e.length!==21||e[0]!==fa&&e[0]!==Pr?null:{kind:e[0]===fa?"key":"script",hash:Kr(e.slice(1))}}catch{return null}}function qt(a){let e=ba.decode(String(a).trim());if(e[0]!==qr||!(e.length===33||e.length===34&&e[33]===1))throw new Error("This is not an HTMLCOIN private key.");let t=e.slice(1,33);return{priv:t,compressed:e.length===34,address:Vr(St.getPublicKey(t,e.length===34))}}var Ss=new TextEncoder,zs=new TextDecoder;var nn=`Home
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
You can receive and view coins. Sending is not open yet. Do not move large amounts here yet.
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
Use a private key (WIF)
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
Sending is not open yet. We are testing it first.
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
No news yet.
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
Connect wallet
Press the button, open your wallet and tap "Connect to the bot". Your keys stay on your device.
Connect to the bot
Connected. You can go back to the chat.
Wallet connected
This button has expired. Send /login again.
No HRC20 tokens were found at this address.
Other tokens, not checked by the team
The token search is still running, so some tokens may be missing.
Connect your wallet
HTML and token balances
All your HRC20 tokens
Details of one token
Show the connected address
Disconnect the wallet
Send /login first, or send an address that starts with H.
Card
Pets
Sign in with your wallet
Your wallet signs a short message to prove the address is yours. No coins move and no fee is paid.
Sign in
Sign out
Create or open a wallet first.
Digital card
Share your contact details with one link or QR code.
Keep health records and make a page that helps if a pet gets lost.
Anyone with the link can see this page. Add only what you want to share.
Photo
Remove photo
Name
Job or title
Company
About
Phone
Email
Website
City
Card link
Use 3 to 40 small letters, numbers or dashes.
This link is already taken.
Colour
Show my HTMLCOIN address
Save
Saved
View page
Copy link
Delete
Delete this for good?
Save contact
Call
Report this page
Add a pet
Animal
Dog
Cat
Bird
Rabbit
Horse
Breed
Date of birth
Show my phone number on the pet's page
This pet is lost
Lost pets
LOST
If you found this pet, please contact the owner.
Health records
Vaccination
Vet visit
Medicine
Details
Date
Next date
Add
Only you can see these records.
This page does not exist.
Write a name.
This photo cannot be used. Choose a JPG or PNG picture.
You can add up to 5 pets.
Please sign in again.
Write the details and a date.
No pets are marked as lost.
Market
Services, jobs and items for sale
Services
Jobs
For sale
I offer a service
I need someone for a job
I am selling something
Add a listing
My listings
Title
Price
Category
Design
Programming
Writing
Translation
Marketing
Electronics
Home and garden
Clothes
Contact
Write at least one way to contact you.
Only signed-in members can see your contact details.
Sign in to see the contact details.
HTMLCOIN does not hold payments or check listings. Do not pay a stranger in advance.
Do not list anything illegal, weapons, drugs, adult content or investment offers.
No listings here yet.
Search
You can add up to 10 listings.
A listing closes by itself after 60 days.
Write a title and a description.
Price to be agreed
Orders and chats
Waiting for an answer
In progress
Marked as finished
Completed
Cancelled
Accept
Decline
Mark as finished
Confirm it is complete
Cancel this order
Nothing here yet.
This cannot be undone. Continue?
Confirm only after you have received the work or the item.
Rate this member
Everyone can read your review.
Stars
Write a short review
Send review
This order is closed.
Order this service
Apply for this job
Ask to buy
Your message opens a chat. The other member can accept or decline.
Reviews
No reviews yet.
Members write these reviews. HTMLCOIN does not check them.
You cannot order your own listing.
You already have an open order here.
Write a message.
The order has changed. Open it again.
The order has changed.
Get order alerts on Telegram
Open Telegram
The alert only says that there is news. It never shows the message.
Order alerts are on. I will write to you when an order changes or a message arrives. Send /alerts to turn them off.
Order alerts are off.
There is news in your HTMLCOIN orders.
This link has expired. Open "Orders and chats" and try again.
Order alerts
Join this round
You are in this round
{0} of 10 players
The wheel turns when 10 players join, or 10 minutes after the second player.
Round {0}
Players
Spot {0}
Recent winners
No rounds have finished yet.
Congratulations!
You won!
{0} won round {1}.
Free rounds for fun. There is no entry fee and no prize. Rounds with HTMLCOIN are not open.
Everyone can see your wallet address when you join.
Check the result
The result is correct.
The result does not match. Please tell support.
How the winner is chosen
Before a round opens we lock a secret number and show its fingerprint. The winner comes from that number and the list of players, so your browser can check the result afterwards.
The wheel turns in {0}
You won Lucky Spin round {0}!
This was a free round, so there is no prize.
Next round
Voting
Make proposals and vote with your wallet.
New proposal
Open for voting
Voting has ended
Not accepted by the team
Ends on {0}
{0} wallets voted
Yes
No
Abstain
Your vote
Sign and vote
Choose one answer.
Your vote is saved. You can change it until the end.
Your address, balance and vote are public.
Each vote counts with the HTML balance at block {0}.
Balances are counted when our node reaches this block.
One wallet counts for at most {0} HTML. At least {1} wallets with HTML must vote.
Result: {0}
Not enough wallets voted.
The vote is a tie.
The team decides how to carry out the result. The vote itself moves no coins.
What should be decided?
Choices, one per line. Leave it empty for Yes, No and Abstain.
Days to vote
Send proposal
The team checks a proposal before voting opens.
No proposals yet.
Voting on this proposal is closed.
You already have 2 proposals waiting.
Who voted
Use 2 to 6 different choices.
All votes with signatures
Launchpad
Make your own HRC20 token after the team has checked your project.
New token
My tokens
Token name
Symbol
Decimals
All tokens go to your wallet. The supply is fixed: nobody can make more, stop transfers or take tokens back.
Send for review
Do not buy a token only because it is listed here. Tokens can lose all their value.
Not created yet
Token created
Waiting for the network
Create the token
Token creation opens when our node has finished copying the chain.
Team fee
Network fee, at most
You pay
Unused gas comes back to your wallet after some blocks.
Your wallet does not have enough HTML.
You can have up to 3 open projects.
Use 3 to 30 English letters or numbers for the name.
Use 2 to 8 English letters or numbers for the symbol.
This symbol is already used.
Write the supply as a whole number.
The last try failed. No token was made, but the network fee was used.
No tokens here yet.
Contract source code
Creator
The network did not accept this. No token was made.
After a change the team checks the project again.
Edit
Coming soon
We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here.
Anyone can describe a token: its name, symbol, supply and purpose.
The team checks each project before it appears.
Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.
Members make proposals about the future of HTMLCOIN.
You vote with your wallet. It is free and no coins move.
More HTML gives a vote more weight, with a limit for each wallet.
Every vote is signed and public, so anyone can check the result.
The opening date will be announced in the news.
Coming soon: the HTMLCOIN launchpad and DAO
What is ready in the HTMLCOIN Hub
Wallet: open your old wallet or make a new one, and see your HTML and HRC20 balances.
Market: offer services, find jobs and sell items, with orders, private chat and reviews.
Digital card and pet profiles with a link and QR code.
Lucky Spin: free rounds with other members.
Telegram bot: the whole hub as an app, with balances and order alerts.
A help book, site search, a white paper and support, in 18 languages.
Our node is copying the chain. Sending coins opens after we have tested it.
Help book
Search help, pages, tokens and listings
Nothing found. Try another word or ask support.
Read more
Good news: the HTMLCOIN chain is running
Other nodes kept working. On 25 December 2026 the network passed block 4,357,620, and a new block still arrives about once a minute.
We know of only a few nodes that are up to date. The chain needs more independent nodes, miners and stakers.
Send HTML
Send to this address
Amount in HTML
Send everything
Check the details
Network fee
Sent. It is confirmed when the next blocks arrive.
Transaction number
The smallest amount is 0.01 HTML.
Write the amount as a number, for example 12.5.
The network did not accept this. No coins were sent.
Check the address carefully. Coins sent to a wrong address cannot come back.
The answer was lost. Check your balance before you try again.
Your coins are in many small parts. Send a smaller amount.
The rest of your coins comes back with the next block.
Listed tokens
All HRC20 tokens on the chain
Anyone can make a token with any name. Compare the contract before you trust one.
Not checked
Wallets that used it
List your token
Contract of the token
Listing fee
The team checks the token first. You pay the fee only after that.
Pay the fee and list it
Listed
Waiting for your payment
This token was not found on the chain.
This token is already listed.
Search by name, symbol or contract
Show more
Statistics
Newest block: {0}
Staking
You can stake today with the HTMLCOIN desktop wallet: keep it open and unlocked for staking. Staking from this wallet needs a network update, which we are preparing.
Listing is free. The team checks each token first.
`;var _t=`Simula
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
Puwede kang tumanggap at tumingin ng coin. Hindi pa bukas ang pagpapadala. Huwag munang maglipat ng malaking halaga rito.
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
Gumamit ng private key (WIF)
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
Hindi pa bukas ang pagpapadala. Sinusubukan muna namin ito.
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
Wala pang balita.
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
Ikonekta ang wallet
Pindutin ang button, buksan ang iyong wallet at i-tap ang "Ikonekta sa bot". Nananatili sa iyong device ang mga susi.
Ikonekta sa bot
Nakakonekta na. Maaari ka nang bumalik sa chat.
Nakakonekta ang wallet
Nag-expire na ang button na ito. Ipadala muli ang /login.
Walang nakitang HRC20 token sa address na ito.
Iba pang token, hindi pa sinusuri ng team
Tumatakbo pa ang paghahanap ng mga token, kaya maaaring may kulang.
Ikonekta ang iyong wallet
Balanse ng HTML at mga token
Lahat ng iyong HRC20 token
Detalye ng isang token
Ipakita ang nakakonektang address
Idiskonekta ang wallet
Ipadala muna ang /login, o magpadala ng address na nagsisimula sa H.
Card
Mga alaga
Mag-sign in gamit ang wallet
Pumipirma ang iyong wallet ng maikling mensahe para patunayang sa iyo ang address. Walang coin na gumagalaw at walang bayad.
Mag-sign in
Mag-sign out
Gumawa o magbukas muna ng wallet.
Digital card
Ibahagi ang iyong mga detalye sa isang link o QR code.
Magtago ng talaan ng kalusugan at gumawa ng pahinang makakatulong kapag nawala ang alaga.
Makikita ng sinumang may link ang pahinang ito. Ilagay lang ang gusto mong ibahagi.
Larawan
Alisin ang larawan
Pangalan
Trabaho o titulo
Kumpanya
Tungkol
Telepono
Email
Website
Lungsod
Link ng card
Gumamit ng 3 hanggang 40 maliit na titik, numero o gitling.
May gumagamit na ng link na ito.
Kulay
Ipakita ang aking HTMLCOIN address
I-save
Na-save na
Tingnan ang pahina
Kopyahin ang link
Burahin
Burahin ito nang tuluyan?
I-save ang contact
Tumawag
I-ulat ang pahinang ito
Magdagdag ng alaga
Hayop
Aso
Pusa
Ibon
Kuneho
Kabayo
Lahi
Petsa ng kapanganakan
Ipakita ang aking numero sa pahina ng alaga
Nawawala ang alagang ito
Mga nawawalang alaga
NAWAWALA
Kung nakita mo ang alagang ito, makipag-ugnayan sa may-ari.
Talaan ng kalusugan
Bakuna
Pagbisita sa beterinaryo
Gamot
Detalye
Petsa
Susunod na petsa
Idagdag
Ikaw lang ang nakakakita ng mga talaang ito.
Walang ganitong pahina.
Isulat ang pangalan.
Hindi magagamit ang larawang ito. Pumili ng JPG o PNG.
Hanggang 5 alaga ang maaari mong idagdag.
Mag-sign in muli.
Isulat ang detalye at petsa.
Walang alagang nakatala bilang nawawala.
Pamilihan
Mga serbisyo, trabaho at paninda
Mga serbisyo
Mga trabaho
Ibinebenta
Nag-aalok ako ng serbisyo
Kailangan ko ng gagawa ng trabaho
May ibinebenta ako
Magdagdag ng listing
Aking mga listing
Pamagat ng listing
Presyo
Kategorya
Disenyo
Programming
Pagsusulat
Pagsasalin
Marketing
Electronics
Bahay at hardin
Damit
Contact
Isulat kahit isang paraan para makontak ka.
Mga naka-sign in na miyembro lang ang makakakita ng iyong contact.
Mag-sign in para makita ang contact.
Hindi humahawak ng bayad ang HTMLCOIN at hindi nito sinusuri ang mga listing. Huwag magbayad nang pauna sa hindi mo kilala.
Bawal ang ilegal, armas, droga, pang-adultong nilalaman at alok na pamumuhunan.
Wala pang listing dito.
Maghanap
Hanggang 10 listing ang maaari mong idagdag.
Kusang nagsasara ang listing pagkaraan ng 60 araw.
Isulat ang pamagat at paglalarawan.
Pag-uusapan ang presyo
Mga order at chat
Naghihintay ng sagot
Ginagawa na
Minarkahang tapos na
Kumpleto na
Kinansela
Tanggapin
Tanggihan
Markahang tapos na
Kumpirmahing kumpleto na
Kanselahin ang order na ito
Wala pang laman dito.
Hindi na ito mababawi. Magpatuloy?
Kumpirmahin lamang kapag natanggap mo na ang gawa o ang item.
Bigyan ng rating ang miyembrong ito
Mababasa ng lahat ang review mo.
Mga bituin
Sumulat ng maikling review
Ipadala ang review
Sarado na ang order na ito.
I-order ang serbisyong ito
Mag-apply sa trabahong ito
Magtanong para bumili
Magbubukas ng chat ang mensahe mo. Puwedeng tanggapin o tanggihan ng kabilang miyembro.
Mga review
Wala pang review.
Mga miyembro ang sumusulat ng mga review na ito. Hindi ito sinusuri ng HTMLCOIN.
Hindi mo puwedeng i-order ang sarili mong listing.
May bukas ka nang order dito.
Sumulat ng mensahe.
Nagbago na ang order. Buksan itong muli.
Nagbago na ang order.
Tumanggap ng abiso ng order sa Telegram
Buksan ang Telegram
Sinasabi lang ng abiso na may bago. Hindi nito ipinapakita ang mensahe.
Naka-on na ang mga abiso ng order. Susulatan kita kapag may nagbago sa order o may dumating na mensahe. Ipadala ang /alerts para i-off ito.
Naka-off na ang mga abiso ng order.
May bago sa iyong mga order sa HTMLCOIN.
Expired na ang link na ito. Buksan ang "Mga order at chat" at subukang muli.
Mga abiso ng order
Sumali sa round na ito
Kasali ka sa round na ito
{0} sa 10 manlalaro
Iikot ang gulong kapag may 10 manlalaro na, o 10 minuto pagkatapos ng ikalawang manlalaro.
Round {0}
Mga manlalaro
Puwesto {0}
Mga huling nanalo
Wala pang natapos na round.
Binabati kita!
Nanalo ka!
Nanalo si {0} sa round {1}.
Libreng round para sa saya. Walang bayad sa pagsali at walang premyo. Hindi pa bukas ang mga round na may HTMLCOIN.
Makikita ng lahat ang address ng wallet mo kapag sumali ka.
Suriin ang resulta
Tama ang resulta.
Hindi tugma ang resulta. Pakisabi sa support.
Paano pinipili ang nanalo
Bago magbukas ang round, naka-lock na ang isang lihim na numero at ipinapakita ang fingerprint nito. Galing sa numerong iyon at sa listahan ng mga manlalaro ang nanalo, kaya masusuri ng browser mo ang resulta pagkatapos.
Iikot ang gulong sa loob ng {0}
Nanalo ka sa Lucky Spin round {0}!
Libreng round ito, kaya walang premyo.
Susunod na round
Botohan
Gumawa ng mga panukala at bumoto gamit ang iyong wallet.
Bagong panukala
Bukas sa pagboto
Tapos na ang botohan
Hindi tinanggap ng team
Magtatapos sa {0}
{0} wallet ang bumoto
Oo
Hindi
Walang pinapanigan
Ang boto mo
Pumirma at bumoto
Pumili ng isang sagot.
Naitala na ang boto mo. Puwede mo itong baguhin hanggang sa katapusan.
Nakikita ng lahat ang address, balanse at boto mo.
Bawat boto ay binibilang ayon sa balanse ng HTML sa block {0}.
Bibilangin ang mga balanse kapag naabot ng node namin ang block na ito.
Hanggang {0} HTML lang ang bilang ng isang wallet. Hindi bababa sa {1} wallet na may HTML ang dapat bumoto.
Resulta: {0}
Kulang ang mga wallet na bumoto.
Tabla ang botohan.
Ang team ang magpapasya kung paano isasagawa ang resulta. Walang coin na gagalaw sa pagboto.
Ano ang dapat pagpasyahan?
Mga pagpipilian, isa bawat linya. Iwanang blangko para sa Oo, Hindi at Walang pinapanigan.
Mga araw ng pagboto
Ipadala ang panukala
Sinusuri ng team ang panukala bago buksan ang botohan.
Wala pang panukala.
Sarado na ang pagboto sa panukalang ito.
May 2 ka nang panukalang naghihintay.
Sino ang bumoto
Gumamit ng 2 hanggang 6 na magkakaibang pagpipilian.
Lahat ng boto na may pirma
Launchpad
Gumawa ng sarili mong HRC20 token pagkatapos suriin ng team ang proyekto mo.
Bagong token
Mga token ko
Pangalan ng token
Simbolo
Mga decimal
Mapupunta sa wallet mo ang lahat ng token. Hindi nagbabago ang supply: walang makakadagdag, makakapigil ng paglilipat o makakabawi ng token.
Ipadala para suriin
Huwag bumili ng token dahil lang nakalista ito rito. Puwedeng mawala ang buong halaga ng mga token.
Hindi pa nagagawa
Nagawa na ang token
Naghihintay sa network
Gawin ang token
Magbubukas ang paggawa ng token kapag natapos ng node namin ang pagkopya ng chain.
Bayad sa team
Bayad sa network, hanggang
Babayaran mo
Babalik sa wallet mo ang hindi nagamit na gas pagkalipas ng ilang block.
Kulang ang HTML sa wallet mo.
Hanggang 3 bukas na proyekto lang ang puwede.
Gumamit ng 3 hanggang 30 letrang Ingles o numero para sa pangalan.
Gumamit ng 2 hanggang 8 letrang Ingles o numero para sa simbolo.
May gumagamit na ng simbolong ito.
Isulat ang supply bilang buong numero.
Hindi nagtagumpay ang huling subok. Walang nagawang token, pero nagamit ang bayad sa network.
Wala pang token dito.
Source code ng contract
Gumawa
Hindi ito tinanggap ng network. Walang nagawang token.
Susuriin muli ng team ang proyekto pagkatapos ng pagbabago.
I-edit
Malapit na
Magdadala kami ng launchpad sa HTMLCOIN. Dito magsisimula ang mga bagong HRC20 token.
Puwedeng ilarawan ng sinuman ang isang token: pangalan, simbolo, supply at layunin.
Sinusuri ng team ang bawat proyekto bago ito lumabas.
Kasabay ng launchpad, magsisimula kami ng DAO, isang decentralised autonomous organisation. Sama-samang magpapasya ang komunidad tungkol sa HTMLCOIN.
Gumagawa ang mga miyembro ng panukala tungkol sa kinabukasan ng HTMLCOIN.
Bumoboto ka gamit ang wallet mo. Libre ito at walang coin na gagalaw.
Mas mabigat ang boto kapag mas maraming HTML, na may hangganan sa bawat wallet.
May pirma at nakikita ng lahat ang bawat boto, kaya masusuri ng sinuman ang resulta.
Iaanunsyo sa balita ang petsa ng pagbubukas.
Malapit na: ang launchpad at DAO ng HTMLCOIN
Ano ang handa na sa HTMLCOIN Hub
Wallet: buksan ang luma o gumawa ng bago, at tingnan ang balanse mong HTML at HRC20.
Market: mag-alok ng serbisyo, maghanap ng trabaho at magbenta, na may order, pribadong chat at review.
Digital card at profile ng alaga na may link at QR code.
Lucky Spin: libreng round kasama ang ibang miyembro.
Telegram bot: ang buong hub bilang app, na may balanse at abiso ng order.
Aklat ng tulong, paghahanap sa site, white paper at suporta, sa 18 wika.
Kinokopya ng node namin ang chain. Magbubukas ang pagpapadala ng coin kapag nasubukan na namin ito.
Aklat ng tulong
Maghanap sa tulong, mga pahina, token at listing
Walang nakita. Sumubok ng ibang salita o magtanong sa support.
Magbasa pa
Magandang balita: tumatakbo ang chain ng HTMLCOIN
Nagpatuloy ang ibang node. Noong Disyembre 25, 2026, lumampas ang network sa block 4,357,620, at may dumarating pa ring bagong block halos bawat minuto.
Iilang node lang ang alam naming napapanahon. Kailangan ng chain ng mas maraming hiwalay na node, miner at staker.
Magpadala ng HTML
Ipadala sa address na ito
Halaga sa HTML
Ipadala lahat
Suriin ang mga detalye
Bayad sa network
Naipadala na. Makukumpirma ito kapag dumating ang mga susunod na block.
Numero ng transaksiyon
0.01 HTML ang pinakamaliit na halaga.
Isulat ang halaga bilang numero, halimbawa 12.5.
Hindi ito tinanggap ng network. Walang naipadalang coin.
Suriing mabuti ang address. Hindi na maibabalik ang coin na naipadala sa maling address.
Hindi natanggap ang sagot. Tingnan muna ang balanse mo bago sumubok ulit.
Nasa maraming maliliit na bahagi ang coin mo. Magpadala ng mas maliit na halaga.
Babalik ang natitirang coin mo sa susunod na block.
Mga nakalistang token
Lahat ng HRC20 token sa chain
Kahit sino ay puwedeng gumawa ng token na may anumang pangalan. Ihambing ang contract bago magtiwala.
Hindi pa nasusuri
Mga wallet na gumamit nito
Ilista ang token mo
Contract ng token
Bayad sa paglista
Susuriin muna ng team ang token. Magbabayad ka lang pagkatapos noon.
Bayaran at ilista ito
Nakalista
Naghihintay ng bayad mo
Hindi nakita ang token na ito sa chain.
Nakalista na ang token na ito.
Maghanap ayon sa pangalan, simbolo o contract
Magpakita pa
Estadistika
Pinakabagong block: {0}
Staking
Puwede ka nang mag-stake ngayon gamit ang desktop wallet ng HTMLCOIN: panatilihin itong bukas at naka-unlock para sa staking. Kailangan ng update ng network ang staking mula sa wallet na ito, at inihahanda namin iyon.
Libre ang paglista. Sinusuri muna ng team ang bawat token.
`;var Kt=`ہوم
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
آپ کوائن وصول کر سکتے اور دیکھ سکتے ہیں۔ بھیجنا ابھی نہیں کھلا۔ ابھی یہاں بڑی رقم نہ لائیں۔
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
پرائیویٹ کی استعمال کریں (WIF)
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
بھیجنا ابھی نہیں کھلا۔ ہم پہلے اسے آزما رہے ہیں۔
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
ابھی کوئی خبر نہیں۔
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
والٹ جوڑیں
بٹن دبائیں، اپنا والٹ کھولیں اور "بوٹ سے جوڑیں" دبائیں۔ آپ کی کیز آپ کے ڈیوائس پر ہی رہتی ہیں۔
بوٹ سے جوڑیں
جڑ گیا۔ اب آپ چیٹ پر واپس جا سکتے ہیں۔
والٹ جڑ گیا
اس بٹن کا وقت ختم ہو گیا۔ دوبارہ /login بھیجیں۔
اس ایڈریس پر کوئی HRC20 ٹوکن نہیں ملا۔
دوسرے ٹوکن، ٹیم نے چیک نہیں کیے
ٹوکن کی تلاش ابھی جاری ہے، اس لیے کچھ ٹوکن رہ سکتے ہیں۔
اپنا والٹ جوڑیں
HTML اور ٹوکن بیلنس
آپ کے تمام HRC20 ٹوکن
ایک ٹوکن کی تفصیل
جڑا ہوا ایڈریس دکھائیں
والٹ الگ کریں
پہلے /login بھیجیں، یا H سے شروع ہونے والا ایڈریس بھیجیں۔
کارڈ
پالتو جانور
اپنے والٹ سے سائن اِن کریں
آپ کا والٹ ایک چھوٹے پیغام پر دستخط کرتا ہے تاکہ ثابت ہو کہ ایڈریس آپ کا ہے۔ کوئی کوائن نہیں جاتا اور کوئی فیس نہیں لگتی۔
سائن اِن
سائن آؤٹ
پہلے والٹ بنائیں یا کھولیں۔
ڈیجیٹل کارڈ
اپنی رابطے کی تفصیل ایک لنک یا QR کوڈ سے شیئر کریں۔
صحت کا ریکارڈ رکھیں اور ایسا صفحہ بنائیں جو جانور گم ہونے پر کام آئے۔
جس کے پاس لنک ہو وہ یہ صفحہ دیکھ سکتا ہے۔ صرف وہی لکھیں جو آپ دکھانا چاہتے ہیں۔
تصویر
تصویر ہٹائیں
نام
کام یا عہدہ
کمپنی
تعارف
فون
ای میل
ویب سائٹ
شہر
کارڈ کا لنک
3 سے 40 چھوٹے انگریزی حروف، ہندسے یا ڈیش استعمال کریں۔
یہ لنک پہلے سے لیا جا چکا ہے۔
رنگ
میرا HTMLCOIN ایڈریس دکھائیں
محفوظ کریں
محفوظ ہو گیا
صفحہ دیکھیں
لنک کاپی کریں
مٹائیں
ہمیشہ کے لیے مٹا دیں؟
رابطہ محفوظ کریں
کال کریں
اس صفحے کی شکایت کریں
پالتو جانور شامل کریں
جانور
کتا
بلی
پرندہ
خرگوش
گھوڑا
نسل
تاریخ پیدائش
جانور کے صفحے پر میرا فون نمبر دکھائیں
یہ جانور گم ہو گیا ہے
گمشدہ جانور
گمشدہ
اگر آپ کو یہ جانور ملا ہے تو مالک سے رابطہ کریں۔
صحت کا ریکارڈ
ویکسین
ڈاکٹر کا معائنہ
دوا
تفصیل
تاریخ
اگلی تاریخ
شامل کریں
یہ ریکارڈ صرف آپ دیکھ سکتے ہیں۔
یہ صفحہ موجود نہیں۔
نام لکھیں۔
یہ تصویر استعمال نہیں ہو سکتی۔ JPG یا PNG تصویر چنیں۔
آپ 5 تک جانور شامل کر سکتے ہیں۔
دوبارہ سائن اِن کریں۔
تفصیل اور تاریخ لکھیں۔
کوئی جانور گمشدہ درج نہیں۔
مارکیٹ
خدمات، کام اور فروخت کی چیزیں
خدمات
کام
برائے فروخت
میں سروس دیتا ہوں
مجھے کام کے لیے کوئی چاہیے
میں کچھ بیچ رہا ہوں
لسٹنگ شامل کریں
میری لسٹنگز
لسٹنگ کا عنوان
قیمت
زمرہ
ڈیزائن
پروگرامنگ
تحریر
ترجمہ
مارکیٹنگ
الیکٹرانکس
گھر اور باغ
کپڑے
رابطہ
رابطے کا کم از کم ایک ذریعہ لکھیں۔
آپ کے رابطے کی تفصیل صرف سائن اِن ممبر دیکھ سکتے ہیں۔
رابطے کی تفصیل دیکھنے کے لیے سائن اِن کریں۔
HTMLCOIN ادائیگی نہیں رکھتا اور لسٹنگ چیک نہیں کرتا۔ اجنبی کو پیشگی رقم نہ دیں۔
غیر قانونی چیزیں، ہتھیار، منشیات، بالغوں کا مواد یا سرمایہ کاری کی پیشکش نہ ڈالیں۔
یہاں ابھی کوئی لسٹنگ نہیں۔
تلاش
آپ 10 تک لسٹنگ شامل کر سکتے ہیں۔
لسٹنگ 60 دن بعد خود بند ہو جاتی ہے۔
عنوان اور تفصیل لکھیں۔
قیمت بات چیت سے طے ہو گی
آرڈرز اور چیٹ
جواب کا انتظار ہے
کام جاری ہے
مکمل ہونے کا نشان لگا دیا گیا
مکمل
منسوخ
قبول کریں
انکار کریں
کام ختم ہونے کا نشان لگائیں
تصدیق کریں کہ کام مکمل ہے
یہ آرڈر منسوخ کریں
ابھی یہاں کچھ نہیں ہے۔
یہ واپس نہیں ہو سکتا۔ جاری رکھیں؟
کام یا چیز ملنے کے بعد ہی تصدیق کریں۔
اس ممبر کو ریٹنگ دیں
آپ کا ریویو سب پڑھ سکتے ہیں۔
ستارے
مختصر ریویو لکھیں
ریویو بھیجیں
یہ آرڈر بند ہے۔
یہ سروس آرڈر کریں
اس کام کے لیے درخواست دیں
خریدنے کے لیے پوچھیں
آپ کے پیغام سے چیٹ کھلے گی۔ دوسرا ممبر قبول یا انکار کر سکتا ہے۔
ریویوز
ابھی کوئی ریویو نہیں۔
یہ ریویوز ممبرز لکھتے ہیں۔ HTMLCOIN ان کی جانچ نہیں کرتا۔
آپ اپنی ہی لسٹنگ آرڈر نہیں کر سکتے۔
یہاں آپ کا ایک آرڈر پہلے سے کھلا ہے۔
پیغام لکھیں۔
آرڈر بدل چکا ہے۔ اسے دوبارہ کھولیں۔
آرڈر بدل چکا ہے۔
آرڈر کی اطلاع ٹیلیگرام پر حاصل کریں
ٹیلیگرام کھولیں
اطلاع میں صرف یہ لکھا ہوتا ہے کہ کچھ نیا ہے۔ پیغام کبھی نہیں دکھایا جاتا۔
آرڈر کی اطلاعات آن ہیں۔ آرڈر بدلنے یا پیغام آنے پر میں آپ کو لکھوں گا۔ بند کرنے کے لیے /alerts بھیجیں۔
آرڈر کی اطلاعات بند ہیں۔
آپ کے HTMLCOIN آرڈرز میں کچھ نیا ہے۔
یہ لنک ختم ہو چکا ہے۔ "آرڈرز اور چیٹ" کھول کر دوبارہ کوشش کریں۔
آرڈر کی اطلاعات
اس راؤنڈ میں شامل ہوں
آپ اس راؤنڈ میں ہیں
10 میں سے {0} کھلاڑی
پہیہ 10 کھلاڑی ہونے پر گھومے گا، یا دوسرے کھلاڑی کے 10 منٹ بعد۔
راؤنڈ {0}
کھلاڑی
جگہ {0}
حالیہ جیتنے والے
ابھی کوئی راؤنڈ مکمل نہیں ہوا۔
مبارک ہو!
آپ جیت گئے!
{0} نے راؤنڈ {1} جیت لیا۔
مفت راؤنڈ صرف تفریح کے لیے ہیں۔ نہ کوئی فیس ہے نہ انعام۔ HTMLCOIN والے راؤنڈ ابھی کھلے نہیں ہیں۔
شامل ہونے پر آپ کا والٹ ایڈریس سب دیکھ سکتے ہیں۔
نتیجہ چیک کریں
نتیجہ درست ہے۔
نتیجہ میل نہیں کھاتا۔ براہ کرم سپورٹ کو بتائیں۔
جیتنے والا کیسے چنا جاتا ہے
راؤنڈ کھلنے سے پہلے ہم ایک خفیہ نمبر لاک کر کے اس کا فنگر پرنٹ دکھاتے ہیں۔ جیتنے والا اسی نمبر اور کھلاڑیوں کی فہرست سے نکلتا ہے، اس لیے بعد میں آپ کا براؤزر نتیجہ چیک کر سکتا ہے۔
پہیہ {0} میں گھومے گا
آپ لکی اسپن راؤنڈ {0} جیت گئے!
یہ مفت راؤنڈ تھا، اس لیے کوئی انعام نہیں۔
اگلا راؤنڈ
ووٹنگ
تجویز دیں اور اپنے والٹ سے ووٹ دیں۔
نئی تجویز
ووٹنگ کھلی ہے
ووٹنگ ختم ہو گئی
ٹیم نے منظور نہیں کی
{0} کو ختم ہوگی
{0} والٹس نے ووٹ دیا
ہاں
نہیں
غیر جانبدار
آپ کا ووٹ
دستخط کریں اور ووٹ دیں
ایک جواب چنیں۔
آپ کا ووٹ محفوظ ہے۔ آپ اسے آخر تک بدل سکتے ہیں۔
آپ کا ایڈریس، بیلنس اور ووٹ سب دیکھ سکتے ہیں۔
ہر ووٹ کا وزن بلاک {0} پر HTML بیلنس سے ہوتا ہے۔
بیلنس تب گنے جائیں گے جب ہمارا نوڈ اس بلاک تک پہنچے گا۔
ایک والٹ زیادہ سے زیادہ {0} HTML تک گنا جاتا ہے۔ HTML والے کم از کم {1} والٹس کا ووٹ ضروری ہے۔
نتیجہ: {0}
کافی والٹس نے ووٹ نہیں دیا۔
ووٹ برابر رہے۔
نتیجے پر عمل کیسے ہو، یہ ٹیم طے کرتی ہے۔ ووٹ سے کوئی کوائن نہیں ہلتا۔
کس بات کا فیصلہ ہونا چاہیے؟
جوابات، ہر لائن میں ایک۔ ہاں، نہیں اور غیر جانبدار کے لیے خالی چھوڑ دیں۔
ووٹنگ کے دن
تجویز بھیجیں
ووٹنگ کھلنے سے پہلے ٹیم تجویز دیکھتی ہے۔
ابھی کوئی تجویز نہیں۔
اس تجویز پر ووٹنگ بند ہے۔
آپ کی 2 تجاویز پہلے سے انتظار میں ہیں۔
کس نے ووٹ دیا
2 سے 6 مختلف جوابات لکھیں۔
دستخط کے ساتھ تمام ووٹ
لانچ پیڈ
ٹیم کے پروجیکٹ دیکھنے کے بعد اپنا HRC20 ٹوکن بنائیں۔
نیا ٹوکن
میرے ٹوکن
ٹوکن کا نام
علامت
اعشاریہ ہندسے
تمام ٹوکن آپ کے والٹ میں جائیں گے۔ سپلائی مقرر ہے: کوئی مزید نہیں بنا سکتا، منتقلی نہیں روک سکتا، نہ ٹوکن واپس لے سکتا ہے۔
جانچ کے لیے بھیجیں
کوئی ٹوکن صرف اس لیے نہ خریدیں کہ وہ یہاں درج ہے۔ ٹوکن کی پوری قیمت ختم ہو سکتی ہے۔
ابھی نہیں بنا
ٹوکن بن گیا
نیٹ ورک کا انتظار ہے
ٹوکن بنائیں
ٹوکن بنانا تب کھلے گا جب ہمارا نوڈ چین کی کاپی مکمل کر لے گا۔
ٹیم کی فیس
نیٹ ورک فیس، زیادہ سے زیادہ
آپ ادا کریں گے
بچی ہوئی گیس کچھ بلاکس کے بعد آپ کے والٹ میں واپس آ جاتی ہے۔
آپ کے والٹ میں کافی HTML نہیں ہے۔
آپ زیادہ سے زیادہ 3 کھلے پروجیکٹ رکھ سکتے ہیں۔
نام کے لیے 3 سے 30 انگریزی حروف یا ہندسے استعمال کریں۔
علامت کے لیے 2 سے 8 انگریزی حروف یا ہندسے استعمال کریں۔
یہ علامت پہلے سے استعمال میں ہے۔
سپلائی پورے عدد میں لکھیں۔
پچھلی کوشش ناکام رہی۔ ٹوکن نہیں بنا، لیکن نیٹ ورک فیس لگ گئی۔
یہاں ابھی کوئی ٹوکن نہیں۔
کنٹریکٹ کا سورس کوڈ
بنانے والا
نیٹ ورک نے اسے قبول نہیں کیا۔ ٹوکن نہیں بنا۔
تبدیلی کے بعد ٹیم پروجیکٹ کو دوبارہ دیکھتی ہے۔
تبدیل کریں
جلد آ رہا ہے
ہم HTMLCOIN پر لانچ پیڈ لا رہے ہیں۔ نئے HRC20 ٹوکن یہیں سے شروع ہوں گے۔
کوئی بھی ٹوکن کی تفصیل دے سکتا ہے: نام، علامت، سپلائی اور مقصد۔
سامنے آنے سے پہلے ٹیم ہر پروجیکٹ دیکھتی ہے۔
لانچ پیڈ کے ساتھ ہم DAO شروع کریں گے، یعنی ڈی سنٹرلائزڈ آٹونومس آرگنائزیشن۔ HTMLCOIN کے فیصلے کمیونٹی مل کر کرے گی۔
ممبرز HTMLCOIN کے مستقبل کے بارے میں تجاویز دیتے ہیں۔
آپ اپنے والٹ سے ووٹ دیتے ہیں۔ یہ مفت ہے اور کوئی کوائن نہیں ہلتا۔
زیادہ HTML سے ووٹ کا وزن بڑھتا ہے، ہر والٹ کی ایک حد کے ساتھ۔
ہر ووٹ پر دستخط ہوتے ہیں اور وہ سب کے سامنے ہوتا ہے، اس لیے کوئی بھی نتیجہ چیک کر سکتا ہے۔
کھلنے کی تاریخ خبروں میں بتائی جائے گی۔
جلد آ رہا ہے: HTMLCOIN کا لانچ پیڈ اور DAO
HTMLCOIN ہب میں کیا تیار ہے
والٹ: پرانا والٹ کھولیں یا نیا بنائیں، اور اپنا HTML اور HRC20 بیلنس دیکھیں۔
مارکیٹ: سروس دیں، کام ڈھونڈیں اور چیزیں بیچیں، آرڈر، نجی چیٹ اور ریویو کے ساتھ۔
لنک اور QR کوڈ کے ساتھ ڈیجیٹل کارڈ اور پالتو جانوروں کی پروفائل۔
لکی اسپن: دوسرے ممبرز کے ساتھ مفت راؤنڈ۔
ٹیلیگرام بوٹ: پورا ہب ایک ایپ کی طرح، بیلنس اور آرڈر کی اطلاع کے ساتھ۔
مدد کی کتاب، سائٹ میں تلاش، وائٹ پیپر اور سپورٹ، 18 زبانوں میں۔
ہمارا نوڈ چین کاپی کر رہا ہے۔ کوائن بھیجنا آزمائش کے بعد کھلے گا۔
مدد کی کتاب
مدد، صفحات، ٹوکن اور لسٹنگ میں تلاش کریں
کچھ نہیں ملا۔ کوئی اور لفظ آزمائیں یا سپورٹ سے پوچھیں۔
مزید پڑھیں
اچھی خبر: HTMLCOIN چین چل رہی ہے
دوسرے نوڈ چلتے رہے۔ 25 دسمبر 2026 کو نیٹ ورک بلاک 4,357,620 سے آگے نکل چکا تھا، اور اب بھی تقریباً ہر منٹ نیا بلاک آتا ہے۔
ہمیں صرف چند تازہ نوڈز کا علم ہے۔ چین کو مزید آزاد نوڈز، مائنرز اور سٹیکرز چاہییں۔
HTML بھیجیں
اس ایڈریس پر بھیجیں
HTML میں رقم
سب بھیجیں
تفصیل چیک کریں
نیٹ ورک فیس
بھیج دیا گیا۔ اگلے بلاک آنے پر اس کی تصدیق ہو جائے گی۔
ٹرانزیکشن نمبر
کم سے کم رقم 0.01 HTML ہے۔
رقم عدد میں لکھیں، مثلاً 12.5۔
نیٹ ورک نے اسے قبول نہیں کیا۔ کوئی کوائن نہیں بھیجا گیا۔
ایڈریس غور سے چیک کریں۔ غلط ایڈریس پر گئے کوائن واپس نہیں آتے۔
جواب نہیں ملا۔ دوبارہ کوشش سے پہلے اپنا بیلنس دیکھیں۔
آپ کے کوائن بہت سے چھوٹے حصوں میں ہیں۔ کم رقم بھیجیں۔
آپ کے باقی کوائن اگلے بلاک کے ساتھ واپس آ جائیں گے۔
لسٹ شدہ ٹوکن
چین کے تمام HRC20 ٹوکن
کوئی بھی کسی بھی نام سے ٹوکن بنا سکتا ہے۔ بھروسا کرنے سے پہلے کنٹریکٹ ملا لیں۔
چیک نہیں ہوا
اسے استعمال کرنے والے والٹس
اپنا ٹوکن لسٹ کریں
ٹوکن کا کنٹریکٹ
لسٹنگ فیس
ٹیم پہلے ٹوکن دیکھتی ہے۔ فیس آپ اس کے بعد ہی دیتے ہیں۔
فیس دیں اور لسٹ کریں
لسٹ ہو گیا
آپ کی ادائیگی کا انتظار ہے
یہ ٹوکن چین پر نہیں ملا۔
یہ ٹوکن پہلے سے لسٹ ہے۔
نام، علامت یا کنٹریکٹ سے تلاش کریں
مزید دکھائیں
اعداد و شمار
تازہ ترین بلاک: {0}
سٹیکنگ
آپ آج ہی HTMLCOIN کے ڈیسک ٹاپ والٹ سے سٹیک کر سکتے ہیں: اسے کھلا اور سٹیکنگ کے لیے ان لاک رکھیں۔ اس والٹ سے سٹیکنگ کے لیے نیٹ ورک کی اپڈیٹ چاہیے، جو ہم تیار کر رہے ہیں۔
لسٹنگ مفت ہے۔ ٹیم پہلے ہر ٹوکن دیکھتی ہے۔
`;var Vt=`होम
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
आप कॉइन पा सकते और देख सकते हैं। भेजना अभी नहीं खुला है। अभी यहाँ बड़ी रकम न लाएँ।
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
निजी कुंजी इस्तेमाल करें (WIF)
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
भेजना अभी नहीं खुला है। हम पहले इसे परख रहे हैं।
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
अभी कोई समाचार नहीं।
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
वॉलेट जोड़ें
बटन दबाएँ, अपना वॉलेट खोलें और "बॉट से जोड़ें" दबाएँ। आपकी कुंजियाँ आपके डिवाइस पर ही रहती हैं।
बॉट से जोड़ें
जुड़ गया। अब आप चैट पर वापस जा सकते हैं।
वॉलेट जुड़ गया
इस बटन का समय खत्म हो गया। फिर से /login भेजें।
इस पते पर कोई HRC20 टोकन नहीं मिला।
दूसरे टोकन, टीम ने जाँचे नहीं हैं
टोकन की खोज अभी चल रही है, इसलिए कुछ टोकन छूट सकते हैं।
अपना वॉलेट जोड़ें
HTML और टोकन बैलेंस
आपके सभी HRC20 टोकन
एक टोकन का विवरण
जुड़ा हुआ पता दिखाएँ
वॉलेट अलग करें
पहले /login भेजें, या H से शुरू होने वाला पता भेजें।
कार्ड
पालतू
अपने वॉलेट से साइन इन करें
आपका वॉलेट एक छोटे संदेश पर हस्ताक्षर करता है ताकि साबित हो कि पता आपका है। कोई कॉइन नहीं जाता और कोई शुल्क नहीं लगता।
साइन इन
साइन आउट
पहले वॉलेट बनाएँ या खोलें।
डिजिटल कार्ड
अपनी संपर्क जानकारी एक लिंक या QR कोड से साझा करें।
स्वास्थ्य रिकॉर्ड रखें और ऐसा पेज बनाएँ जो पालतू के खोने पर काम आए।
लिंक वाला कोई भी यह पेज देख सकता है। केवल वही लिखें जो आप दिखाना चाहते हैं।
फ़ोटो
फ़ोटो हटाएँ
नाम
काम या पद
कंपनी
परिचय
फ़ोन
ईमेल
वेबसाइट
शहर
कार्ड का लिंक
3 से 40 छोटे अंग्रेज़ी अक्षर, अंक या डैश इस्तेमाल करें।
यह लिंक पहले से लिया जा चुका है।
रंग
मेरा HTMLCOIN पता दिखाएँ
सहेजें
सहेजा गया
पेज देखें
लिंक कॉपी करें
मिटाएँ
इसे हमेशा के लिए मिटाएँ?
संपर्क सहेजें
कॉल करें
इस पेज की शिकायत करें
पालतू जोड़ें
जानवर
कुत्ता
बिल्ली
पक्षी
खरगोश
घोड़ा
नस्ल
जन्म तिथि
पालतू के पेज पर मेरा फ़ोन नंबर दिखाएँ
यह पालतू खो गया है
खोए हुए पालतू
खोया हुआ
अगर आपको यह पालतू मिला है, तो मालिक से संपर्क करें।
स्वास्थ्य रिकॉर्ड
टीका
पशु चिकित्सक
दवा
विवरण
तारीख
अगली तारीख
जोड़ें
ये रिकॉर्ड केवल आप देख सकते हैं।
यह पेज मौजूद नहीं है।
नाम लिखें।
यह फ़ोटो इस्तेमाल नहीं हो सकती। JPG या PNG चुनें।
आप 5 तक पालतू जोड़ सकते हैं।
फिर से साइन इन करें।
विवरण और तारीख लिखें।
कोई पालतू खोया हुआ दर्ज नहीं है।
बाज़ार
सेवाएँ, काम और बिक्री की चीज़ें
सेवाएँ
काम
बिक्री के लिए
मैं सेवा देता हूँ
मुझे काम के लिए कोई चाहिए
मैं कुछ बेच रहा हूँ
लिस्टिंग जोड़ें
मेरी लिस्टिंग
लिस्टिंग का शीर्षक
कीमत
श्रेणी
डिज़ाइन
प्रोग्रामिंग
लेखन
अनुवाद
मार्केटिंग
इलेक्ट्रॉनिक्स
घर और बगीचा
कपड़े
संपर्क
संपर्क का कम से कम एक तरीका लिखें।
आपके संपर्क की जानकारी केवल साइन इन सदस्य देख सकते हैं।
संपर्क देखने के लिए साइन इन करें।
HTMLCOIN भुगतान नहीं रखता और लिस्टिंग की जाँच नहीं करता। अजनबी को पहले से पैसे न दें।
अवैध चीज़ें, हथियार, नशीले पदार्थ, वयस्क सामग्री या निवेश के प्रस्ताव न डालें।
यहाँ अभी कोई लिस्टिंग नहीं है।
खोजें
आप 10 तक लिस्टिंग जोड़ सकते हैं।
लिस्टिंग 60 दिन बाद अपने आप बंद हो जाती है।
शीर्षक और विवरण लिखें।
कीमत बातचीत से तय होगी
ऑर्डर और चैट
जवाब का इंतज़ार है
काम जारी है
पूरा होने का निशान लगाया गया
पूरा हुआ
रद्द
स्वीकार करें
मना करें
काम खत्म होने का निशान लगाएँ
पुष्टि करें कि काम पूरा है
यह ऑर्डर रद्द करें
अभी यहाँ कुछ नहीं है।
इसे वापस नहीं किया जा सकता। जारी रखें?
काम या सामान मिलने के बाद ही पुष्टि करें।
इस सदस्य को रेटिंग दें
आपका रिव्यू सब पढ़ सकते हैं।
सितारे
छोटा रिव्यू लिखें
रिव्यू भेजें
यह ऑर्डर बंद है।
यह सेवा ऑर्डर करें
इस काम के लिए आवेदन करें
खरीदने के लिए पूछें
आपके संदेश से चैट खुलेगी। दूसरा सदस्य स्वीकार या मना कर सकता है।
रिव्यू
अभी कोई रिव्यू नहीं।
ये रिव्यू सदस्य लिखते हैं। HTMLCOIN इनकी जाँच नहीं करता।
आप अपनी ही लिस्टिंग ऑर्डर नहीं कर सकते।
यहाँ आपका एक ऑर्डर पहले से खुला है।
संदेश लिखें।
ऑर्डर बदल गया है। इसे फिर से खोलें।
ऑर्डर बदल गया है।
ऑर्डर की सूचना टेलीग्राम पर पाएँ
टेलीग्राम खोलें
सूचना में सिर्फ़ यह लिखा होता है कि कुछ नया है। संदेश कभी नहीं दिखता।
ऑर्डर की सूचनाएँ चालू हैं। ऑर्डर बदलने या संदेश आने पर मैं आपको लिखूँगा। बंद करने के लिए /alerts भेजें।
ऑर्डर की सूचनाएँ बंद हैं।
आपके HTMLCOIN ऑर्डर में कुछ नया है।
यह लिंक समाप्त हो गया है। "ऑर्डर और चैट" खोलकर फिर कोशिश करें।
ऑर्डर की सूचनाएँ
इस राउंड में शामिल हों
आप इस राउंड में हैं
10 में से {0} खिलाड़ी
पहिया 10 खिलाड़ी होने पर घूमेगा, या दूसरे खिलाड़ी के 10 मिनट बाद।
राउंड {0}
खिलाड़ी
जगह {0}
हाल के विजेता
अभी कोई राउंड पूरा नहीं हुआ।
बधाई हो!
आप जीत गए!
{0} ने राउंड {1} जीता।
मुफ़्त राउंड सिर्फ़ मज़े के लिए हैं। न कोई फ़ीस है, न इनाम। HTMLCOIN वाले राउंड अभी खुले नहीं हैं।
शामिल होने पर आपका वॉलेट पता सब देख सकते हैं।
नतीजा जाँचें
नतीजा सही है।
नतीजा मेल नहीं खाता। कृपया सपोर्ट को बताएँ।
विजेता कैसे चुना जाता है
राउंड खुलने से पहले हम एक गुप्त नंबर लॉक करके उसका फ़िंगरप्रिंट दिखाते हैं। विजेता उसी नंबर और खिलाड़ियों की सूची से निकलता है, इसलिए बाद में आपका ब्राउज़र नतीजा जाँच सकता है।
पहिया {0} में घूमेगा
आप लकी स्पिन राउंड {0} जीत गए!
यह मुफ़्त राउंड था, इसलिए कोई इनाम नहीं है।
अगला राउंड
मतदान
प्रस्ताव दें और अपने वॉलेट से वोट करें।
नया प्रस्ताव
मतदान खुला है
मतदान समाप्त हो गया
टीम ने स्वीकार नहीं किया
{0} को समाप्त होगा
{0} वॉलेट ने वोट दिया
हाँ
नहीं
तटस्थ
आपका वोट
हस्ताक्षर करें और वोट दें
एक जवाब चुनें।
आपका वोट सहेज लिया गया है। आप इसे अंत तक बदल सकते हैं।
आपका पता, बैलेंस और वोट सब देख सकते हैं।
हर वोट का वज़न ब्लॉक {0} पर HTML बैलेंस से होता है।
बैलेंस तब गिने जाएँगे जब हमारा नोड इस ब्लॉक तक पहुँचेगा।
एक वॉलेट ज़्यादा से ज़्यादा {0} HTML तक गिना जाता है। HTML वाले कम से कम {1} वॉलेट का वोट ज़रूरी है।
नतीजा: {0}
पर्याप्त वॉलेट ने वोट नहीं दिया।
वोट बराबर रहे।
नतीजे पर अमल कैसे हो, यह टीम तय करती है। वोट से कोई कॉइन नहीं हिलता।
किस बात का फ़ैसला होना चाहिए?
विकल्प, हर लाइन में एक। हाँ, नहीं और तटस्थ के लिए खाली छोड़ दें।
मतदान के दिन
प्रस्ताव भेजें
मतदान खुलने से पहले टीम प्रस्ताव देखती है।
अभी कोई प्रस्ताव नहीं।
इस प्रस्ताव पर मतदान बंद है।
आपके 2 प्रस्ताव पहले से इंतज़ार में हैं।
किसने वोट दिया
2 से 6 अलग-अलग विकल्प लिखें।
हस्ताक्षर के साथ सभी वोट
लॉन्चपैड
टीम के प्रोजेक्ट जाँचने के बाद अपना HRC20 टोकन बनाएँ।
नया टोकन
मेरे टोकन
टोकन का नाम
प्रतीक
दशमलव अंक
सभी टोकन आपके वॉलेट में जाएँगे। सप्लाई तय है: कोई और नहीं बना सकता, ट्रांसफ़र नहीं रोक सकता, न टोकन वापस ले सकता है।
जाँच के लिए भेजें
कोई टोकन सिर्फ़ इसलिए न खरीदें कि वह यहाँ सूचीबद्ध है। टोकन की पूरी कीमत खत्म हो सकती है।
अभी नहीं बना
टोकन बन गया
नेटवर्क का इंतज़ार है
टोकन बनाएँ
टोकन बनाना तब खुलेगा जब हमारा नोड चेन की कॉपी पूरी कर लेगा।
टीम की फ़ीस
नेटवर्क फ़ीस, अधिकतम
आप भुगतान करेंगे
बची हुई गैस कुछ ब्लॉक बाद आपके वॉलेट में लौट आती है।
आपके वॉलेट में पर्याप्त HTML नहीं है।
आप अधिकतम 3 खुले प्रोजेक्ट रख सकते हैं।
नाम के लिए 3 से 30 अंग्रेज़ी अक्षर या अंक लिखें।
प्रतीक के लिए 2 से 8 अंग्रेज़ी अक्षर या अंक लिखें।
यह प्रतीक पहले से इस्तेमाल में है।
सप्लाई पूर्ण संख्या में लिखें।
पिछली कोशिश नाकाम रही। टोकन नहीं बना, लेकिन नेटवर्क फ़ीस लग गई।
यहाँ अभी कोई टोकन नहीं।
कॉन्ट्रैक्ट का सोर्स कोड
बनाने वाला
नेटवर्क ने इसे स्वीकार नहीं किया। टोकन नहीं बना।
बदलाव के बाद टीम प्रोजेक्ट को फिर जाँचती है।
बदलें
जल्द आ रहा है
हम HTMLCOIN पर लॉन्चपैड ला रहे हैं। नए HRC20 टोकन यहीं से शुरू होंगे।
कोई भी टोकन का विवरण दे सकता है: नाम, प्रतीक, सप्लाई और उद्देश्य।
दिखने से पहले टीम हर प्रोजेक्ट जाँचती है।
लॉन्चपैड के साथ हम DAO शुरू करेंगे, यानी विकेंद्रीकृत स्वायत्त संगठन। HTMLCOIN के फ़ैसले समुदाय मिलकर करेगा।
सदस्य HTMLCOIN के भविष्य के बारे में प्रस्ताव देते हैं।
आप अपने वॉलेट से वोट करते हैं। यह मुफ़्त है और कोई कॉइन नहीं हिलता।
ज़्यादा HTML से वोट का वज़न बढ़ता है, हर वॉलेट की एक सीमा के साथ।
हर वोट पर हस्ताक्षर होते हैं और वह सार्वजनिक होता है, इसलिए कोई भी नतीजा जाँच सकता है।
खुलने की तारीख समाचार में बताई जाएगी।
जल्द आ रहा है: HTMLCOIN का लॉन्चपैड और DAO
HTMLCOIN हब में क्या तैयार है
वॉलेट: पुराना वॉलेट खोलें या नया बनाएँ, और अपना HTML और HRC20 बैलेंस देखें।
मार्केट: सेवा दें, काम ढूँढें और चीज़ें बेचें, ऑर्डर, निजी चैट और रिव्यू के साथ।
लिंक और QR कोड के साथ डिजिटल कार्ड और पालतू प्रोफ़ाइल।
लकी स्पिन: दूसरे सदस्यों के साथ मुफ़्त राउंड।
टेलीग्राम बॉट: पूरा हब एक ऐप की तरह, बैलेंस और ऑर्डर सूचना के साथ।
सहायता पुस्तक, साइट में खोज, व्हाइट पेपर और सहायता, 18 भाषाओं में।
हमारा नोड चेन कॉपी कर रहा है। कॉइन भेजना परखने के बाद खुलेगा।
सहायता पुस्तक
सहायता, पेज, टोकन और लिस्टिंग में खोजें
कुछ नहीं मिला। कोई और शब्द आज़माएँ या सहायता से पूछें।
और पढ़ें
अच्छी ख़बर: HTMLCOIN चेन चल रही है
दूसरे नोड चलते रहे। 25 दिसंबर 2026 को नेटवर्क ब्लॉक 4,357,620 से आगे निकल चुका था, और अब भी लगभग हर मिनट नया ब्लॉक आता है।
हमें सिर्फ़ कुछ ही ताज़ा नोड पता हैं। चेन को और स्वतंत्र नोड, माइनर और स्टेकर चाहिए।
HTML भेजें
इस पते पर भेजें
HTML में रकम
सब भेजें
विवरण जाँचें
नेटवर्क फ़ीस
भेज दिया गया। अगले ब्लॉक आने पर इसकी पुष्टि हो जाएगी।
लेनदेन संख्या
सबसे छोटी रकम 0.01 HTML है।
रकम संख्या में लिखें, जैसे 12.5।
नेटवर्क ने इसे स्वीकार नहीं किया। कोई कॉइन नहीं भेजा गया।
पता ध्यान से जाँचें। गलत पते पर गए कॉइन वापस नहीं आते।
जवाब नहीं मिला। दोबारा कोशिश से पहले अपना बैलेंस देखें।
आपके कॉइन बहुत से छोटे हिस्सों में हैं। कम रकम भेजें।
आपके बाकी कॉइन अगले ब्लॉक के साथ लौट आएँगे।
सूचीबद्ध टोकन
चेन के सभी HRC20 टोकन
कोई भी किसी भी नाम से टोकन बना सकता है। भरोसा करने से पहले कॉन्ट्रैक्ट मिला लें।
जाँचा नहीं गया
इसे इस्तेमाल करने वाले वॉलेट
अपना टोकन सूचीबद्ध करें
टोकन का कॉन्ट्रैक्ट
लिस्टिंग फ़ीस
टीम पहले टोकन जाँचती है। फ़ीस आप उसके बाद ही देते हैं।
फ़ीस दें और सूचीबद्ध करें
सूचीबद्ध
आपके भुगतान का इंतज़ार है
यह टोकन चेन पर नहीं मिला।
यह टोकन पहले से सूचीबद्ध है।
नाम, प्रतीक या कॉन्ट्रैक्ट से खोजें
और दिखाएँ
आँकड़े
सबसे नया ब्लॉक: {0}
स्टेकिंग
आप आज ही HTMLCOIN के डेस्कटॉप वॉलेट से स्टेक कर सकते हैं: उसे खुला और स्टेकिंग के लिए अनलॉक रखें। इस वॉलेट से स्टेकिंग के लिए नेटवर्क अपडेट चाहिए, जिसे हम तैयार कर रहे हैं।
लिस्टिंग मुफ़्त है। टीम पहले हर टोकन जाँचती है।
`;var Ut=`الرئيسية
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
يمكنك استلام العملات وعرضها. الإرسال غير مفتوح بعد. لا تنقل مبالغ كبيرة إلى هنا الآن.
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
استخدام مفتاح خاص (WIF)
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
الإرسال غير مفتوح بعد. نحن نختبره أولًا.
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
لا توجد أخبار بعد.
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
ربط المحفظة
اضغط الزر وافتح محفظتك ثم اضغط "الربط بالبوت". تبقى مفاتيحك على جهازك.
الربط بالبوت
تم الربط. يمكنك العودة إلى المحادثة.
تم ربط المحفظة
انتهت صلاحية هذا الزر. أرسل /login مرة أخرى.
لم يُعثر على رموز HRC20 في هذا العنوان.
رموز أخرى لم يفحصها الفريق
ما زال البحث عن الرموز جاريًا، لذلك قد ينقص بعضها.
اربط محفظتك
أرصدة HTML والرموز
كل رموز HRC20 لديك
تفاصيل رمز واحد
إظهار العنوان المرتبط
فصل المحفظة
أرسل /login أولًا، أو أرسل عنوانًا يبدأ بحرف H.
البطاقة
الحيوانات
سجّل الدخول بمحفظتك
توقّع محفظتك رسالة قصيرة لإثبات أن العنوان لك. لا تتحرك أي عملات ولا تُدفع رسوم.
تسجيل الدخول
تسجيل الخروج
أنشئ محفظة أو افتحها أولًا.
بطاقة رقمية
شارك بيانات الاتصال برابط واحد أو رمز QR.
احفظ السجل الصحي وأنشئ صفحة تساعد إذا ضاع حيوانك.
يمكن لكل من لديه الرابط رؤية هذه الصفحة. أضف فقط ما تريد مشاركته.
صورة
إزالة الصورة
الاسم
الوظيفة أو اللقب
الشركة
نبذة
الهاتف
البريد الإلكتروني
الموقع
المدينة
رابط البطاقة
استخدم من 3 إلى 40 حرفًا إنجليزيًا صغيرًا أو رقمًا أو شرطة.
هذا الرابط مستخدم بالفعل.
اللون
إظهار عنوان HTMLCOIN الخاص بي
حفظ
تم الحفظ
عرض الصفحة
نسخ الرابط
حذف
حذف نهائي؟
حفظ جهة الاتصال
اتصال
الإبلاغ عن هذه الصفحة
إضافة حيوان
الحيوان
كلب
قطة
طائر
أرنب
حصان
السلالة
تاريخ الميلاد
إظهار رقم هاتفي في صفحة الحيوان
هذا الحيوان مفقود
حيوانات مفقودة
مفقود
إن وجدت هذا الحيوان فتواصل مع صاحبه.
السجل الصحي
تطعيم
زيارة بيطرية
دواء
التفاصيل
التاريخ
التاريخ التالي
إضافة
أنت فقط من يرى هذه السجلات.
هذه الصفحة غير موجودة.
اكتب اسمًا.
لا يمكن استخدام هذه الصورة. اختر صورة JPG أو PNG.
يمكنك إضافة 5 حيوانات كحد أقصى.
سجّل الدخول مرة أخرى.
اكتب التفاصيل والتاريخ.
لا توجد حيوانات مسجلة كمفقودة.
السوق
خدمات ووظائف وأغراض للبيع
الخدمات
الوظائف
للبيع
أقدّم خدمة
أحتاج إلى من ينفّذ عملًا
أبيع شيئًا
إضافة إعلان
إعلاناتي
عنوان الإعلان
السعر
الفئة
تصميم
برمجة
كتابة
ترجمة
تسويق
إلكترونيات
المنزل والحديقة
ملابس
الاتصال بالمعلن
اكتب وسيلة تواصل واحدة على الأقل.
يرى الأعضاء المسجّلون فقط بيانات الاتصال الخاصة بك.
سجّل الدخول لرؤية بيانات الاتصال.
لا يحتفظ HTMLCOIN بالمدفوعات ولا يفحص الإعلانات. لا تدفع مقدمًا لشخص لا تعرفه.
لا تعرض شيئًا غير قانوني أو أسلحة أو مخدرات أو محتوى للبالغين أو عروض استثمار.
لا توجد إعلانات هنا بعد.
بحث
يمكنك إضافة 10 إعلانات كحد أقصى.
يُغلق الإعلان تلقائيًا بعد 60 يومًا.
اكتب عنوانًا ووصفًا.
السعر بالاتفاق
الطلبات والمحادثات
في انتظار الرد
قيد التنفيذ
تم وضع علامة منتهٍ
مكتمل
ملغى
قبول
رفض
وضع علامة منتهٍ
تأكيد الاكتمال
إلغاء هذا الطلب
لا يوجد شيء هنا بعد.
لا يمكن التراجع عن هذا. هل تريد المتابعة؟
أكّد فقط بعد استلام العمل أو السلعة.
قيّم هذا العضو
يمكن للجميع قراءة تقييمك.
النجوم
اكتب تقييمًا قصيرًا
إرسال التقييم
هذا الطلب مغلق.
اطلب هذه الخدمة
تقدّم لهذه الوظيفة
اطلب الشراء
رسالتك تفتح محادثة. يمكن للعضو الآخر القبول أو الرفض.
التقييمات
لا توجد تقييمات بعد.
يكتب الأعضاء هذه التقييمات. ‏HTMLCOIN لا يتحقق منها.
لا يمكنك طلب إعلانك الخاص.
لديك طلب مفتوح هنا بالفعل.
اكتب رسالة.
تغيّر الطلب. افتحه مرة أخرى.
تغيّر الطلب.
استلام تنبيهات الطلبات على تيليجرام
فتح تيليجرام
يخبرك التنبيه بوجود جديد فقط، ولا يعرض الرسالة أبدًا.
تنبيهات الطلبات مفعّلة. سأكتب لك عندما يتغيّر طلب أو تصل رسالة. أرسل /alerts لإيقافها.
تنبيهات الطلبات متوقفة.
هناك جديد في طلباتك على HTMLCOIN.
انتهت صلاحية هذا الرابط. افتح "الطلبات والمحادثات" وحاول مرة أخرى.
تنبيهات الطلبات
انضم إلى هذه الجولة
أنت في هذه الجولة
{0} من 10 لاعبين
تدور العجلة عند انضمام 10 لاعبين، أو بعد 10 دقائق من اللاعب الثاني.
الجولة {0}
اللاعبون
مكان {0}
آخر الفائزين
لم تنتهِ أي جولة بعد.
تهانينا!
لقد فزت!
فاز {0} بالجولة {1}.
جولات مجانية للمتعة. لا رسوم دخول ولا جائزة. الجولات بعملة HTMLCOIN غير مفتوحة.
يمكن للجميع رؤية عنوان محفظتك عند انضمامك.
تحقق من النتيجة
النتيجة صحيحة.
النتيجة غير متطابقة. يرجى إبلاغ الدعم.
كيف يتم اختيار الفائز
قبل فتح الجولة نثبّت رقمًا سريًا ونعرض بصمته. يُحدَّد الفائز من هذا الرقم وقائمة اللاعبين، لذلك يستطيع متصفحك التحقق من النتيجة لاحقًا.
تدور العجلة خلال {0}
لقد فزت بجولة الدوران المحظوظ {0}!
كانت هذه جولة مجانية، لذلك لا توجد جائزة.
الجولة التالية
التصويت
قدّم مقترحات وصوّت بمحفظتك.
مقترح جديد
مفتوح للتصويت
انتهى التصويت
لم يقبله الفريق
ينتهي في {0}
عدد المحافظ المصوّتة: {0}
نعم
لا
امتناع
صوتك
وقّع وصوّت
اختر إجابة واحدة.
تم حفظ صوتك. يمكنك تغييره حتى النهاية.
عنوانك ورصيدك وصوتك ظاهرة للجميع.
يُحتسب كل صوت حسب رصيد HTML عند الكتلة {0}.
تُحتسب الأرصدة عندما تصل عقدتنا إلى هذه الكتلة.
تُحتسب المحفظة الواحدة بحد أقصى {0} HTML. يجب أن تصوّت {1} محافظ على الأقل تملك HTML.
النتيجة: {0}
لم يصوّت عدد كافٍ من المحافظ.
انتهى التصويت بالتعادل.
يقرر الفريق كيفية تنفيذ النتيجة. التصويت نفسه لا ينقل أي عملات.
ما الذي يجب اتخاذ قرار بشأنه؟
الخيارات، واحد في كل سطر. اتركه فارغًا لنعم ولا وامتناع.
أيام التصويت
إرسال المقترح
يراجع الفريق المقترح قبل فتح التصويت.
لا توجد مقترحات بعد.
التصويت على هذا المقترح مغلق.
لديك مقترحان قيد الانتظار بالفعل.
من صوّت
استخدم من 2 إلى 6 خيارات مختلفة.
كل الأصوات مع التوقيعات
منصة الإطلاق
أنشئ رمز HRC20 الخاص بك بعد أن يراجع الفريق مشروعك.
رمز جديد
رموزي
اسم الرمز
الاختصار
المنازل العشرية
تذهب كل الرموز إلى محفظتك. الكمية ثابتة: لا يمكن لأحد إصدار المزيد أو إيقاف التحويلات أو استرداد الرموز.
إرسال للمراجعة
لا تشترِ رمزًا لمجرد أنه مدرج هنا. قد تفقد الرموز كل قيمتها.
لم يُنشأ بعد
تم إنشاء الرمز
في انتظار الشبكة
إنشاء الرمز
يُفتح إنشاء الرموز عندما تنتهي عقدتنا من نسخ السلسلة.
رسوم الفريق
رسوم الشبكة كحد أقصى
ستدفع
يعود الغاز غير المستخدم إلى محفظتك بعد عدة كتل.
لا يوجد HTML كافٍ في محفظتك.
يمكنك امتلاك 3 مشاريع مفتوحة كحد أقصى.
استخدم من 3 إلى 30 حرفًا إنجليزيًا أو رقمًا للاسم.
استخدم من 2 إلى 8 أحرف إنجليزية أو أرقام للاختصار.
هذا الاختصار مستخدم بالفعل.
اكتب الكمية كعدد صحيح.
فشلت المحاولة الأخيرة. لم يُنشأ أي رمز، لكن رسوم الشبكة استُهلكت.
لا توجد رموز هنا بعد.
الشيفرة المصدرية للعقد
المنشئ
لم تقبل الشبكة هذا. لم يُنشأ أي رمز.
بعد أي تغيير يراجع الفريق المشروع مرة أخرى.
تعديل
قريبًا
نُحضر منصة إطلاق إلى HTMLCOIN. ستبدأ رموز HRC20 الجديدة من هنا.
يمكن لأي شخص وصف رمز: اسمه واختصاره وكميته وهدفه.
يراجع الفريق كل مشروع قبل ظهوره.
مع منصة الإطلاق سنبدأ DAO، أي منظمة لامركزية ذاتية الإدارة. سيقرر المجتمع معًا بشأن HTMLCOIN.
يقدّم الأعضاء مقترحات حول مستقبل HTMLCOIN.
تصوّت بمحفظتك. التصويت مجاني ولا تتحرك أي عملات.
كلما زاد رصيد HTML زاد وزن الصوت، مع حد لكل محفظة.
كل صوت موقّع وعلني، لذلك يستطيع أي شخص التحقق من النتيجة.
سيُعلن موعد الافتتاح في الأخبار.
قريبًا: منصة الإطلاق وDAO من HTMLCOIN
ما الجاهز في HTMLCOIN Hub
المحفظة: افتح محفظتك القديمة أو أنشئ جديدة، وشاهد أرصدة HTML وHRC20.
السوق: اعرض خدمات واعثر على عمل وبِع السلع، مع الطلبات والمحادثة الخاصة والتقييمات.
بطاقة رقمية وملفات للحيوانات الأليفة برابط ورمز QR.
الدوران المحظوظ: جولات مجانية مع أعضاء آخرين.
بوت تيليجرام: المركز كله كتطبيق، مع الأرصدة وتنبيهات الطلبات.
كتاب مساعدة وبحث في الموقع وورقة بيضاء ودعم، بـ18 لغة.
عقدتنا تنسخ السلسلة. يُفتح إرسال العملات بعد أن نختبره.
كتاب المساعدة
ابحث في المساعدة والصفحات والرموز والإعلانات
لم يُعثر على شيء. جرّب كلمة أخرى أو اسأل الدعم.
اقرأ المزيد
خبر سار: سلسلة HTMLCOIN تعمل
واصلت عقد أخرى العمل. في 25 ديسمبر 2026 تجاوزت الشبكة الكتلة 4,357,620، وما زالت كتلة جديدة تصل كل دقيقة تقريبًا.
لا نعرف سوى عدد قليل من العقد المحدّثة. تحتاج السلسلة إلى المزيد من العقد والمعدّنين والمشاركين المستقلين.
إرسال HTML
أرسل إلى هذا العنوان
المبلغ بعملة HTML
إرسال الكل
تحقق من التفاصيل
رسوم الشبكة
تم الإرسال. يتأكد عند وصول الكتل التالية.
رقم المعاملة
أصغر مبلغ هو 0.01 HTML.
اكتب المبلغ كرقم، مثل 12.5.
لم تقبل الشبكة هذا. لم تُرسل أي عملات.
تحقق من العنوان جيدًا. العملات المرسلة إلى عنوان خاطئ لا تعود.
ضاع الرد. تحقق من رصيدك قبل المحاولة مرة أخرى.
عملاتك موزعة على أجزاء صغيرة كثيرة. أرسل مبلغًا أصغر.
تعود بقية عملاتك مع الكتلة التالية.
الرموز المدرجة
كل رموز HRC20 على السلسلة
يمكن لأي شخص إنشاء رمز بأي اسم. قارن العقد قبل أن تثق به.
لم يُفحص
المحافظ التي استخدمته
أدرج رمزك
عقد الرمز
رسوم الإدراج
يفحص الفريق الرمز أولًا. تدفع الرسوم بعد ذلك فقط.
ادفع الرسوم وأدرجه
مدرج
في انتظار دفعتك
لم يُعثر على هذا الرمز في السلسلة.
هذا الرمز مدرج بالفعل.
ابحث بالاسم أو الاختصار أو العقد
عرض المزيد
الإحصاءات
أحدث كتلة: {0}
التخزين
يمكنك التخزين اليوم بمحفظة HTMLCOIN لسطح المكتب: أبقها مفتوحة وغير مقفلة للتخزين. التخزين من هذه المحفظة يحتاج إلى تحديث للشبكة نعمل على إعداده.
الإدراج مجاني. يفحص الفريق كل رمز أولًا.
`;var Ft=`خانه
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
می‌توانید کوین دریافت کنید و ببینید. ارسال هنوز باز نیست. فعلاً مبلغ زیادی به اینجا منتقل نکنید.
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
استفاده از کلید خصوصی (WIF)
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
ارسال هنوز باز نیست. نخست آن را آزمایش می‌کنیم.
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
هنوز خبری نیست.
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
اتصال کیف پول
دکمه را بزنید، کیف پول را باز کنید و «اتصال به ربات» را بزنید. کلیدها روی دستگاه شما می‌مانند.
اتصال به ربات
وصل شد. می‌توانید به گفتگو برگردید.
کیف پول وصل شد
زمان این دکمه تمام شده است. دوباره /login بفرستید.
هیچ توکن HRC20 در این آدرس پیدا نشد.
توکن‌های دیگر که تیم بررسی نکرده است
جستجوی توکن‌ها هنوز ادامه دارد، پس شاید برخی نشان داده نشوند.
کیف پول خود را وصل کنید
موجودی HTML و توکن‌ها
همه توکن‌های HRC20 شما
جزئیات یک توکن
نمایش آدرس متصل
قطع اتصال کیف پول
نخست /login را بفرستید یا آدرسی که با H شروع می‌شود.
کارت
حیوانات
ورود با کیف پول
کیف پول شما پیام کوتاهی را امضا می‌کند تا ثابت شود آدرس از آن شماست. کوینی جابه‌جا نمی‌شود و کارمزدی ندارد.
ورود
خروج
نخست کیف پول بسازید یا باز کنید.
کارت دیجیتال
اطلاعات تماس خود را با یک لینک یا کد QR به اشتراک بگذارید.
سوابق سلامت را نگه دارید و صفحه‌ای بسازید که هنگام گم شدن حیوان کمک کند.
هر کس لینک را داشته باشد این صفحه را می‌بیند. فقط آنچه می‌خواهید دیده شود بنویسید.
عکس
حذف عکس
نام
شغل یا عنوان
شرکت
درباره
تلفن
ایمیل
وب‌سایت
شهر
لینک کارت
از 3 تا 40 حرف کوچک انگلیسی، عدد یا خط تیره استفاده کنید.
این لینک پیش‌تر گرفته شده است.
رنگ
نمایش آدرس HTMLCOIN من
ذخیره
ذخیره شد
دیدن صفحه
کپی لینک
حذف
برای همیشه حذف شود؟
ذخیره مخاطب
تماس
گزارش این صفحه
افزودن حیوان
حیوان
سگ
گربه
پرنده
خرگوش
اسب
نژاد
تاریخ تولد
نمایش شماره من در صفحه حیوان
این حیوان گم شده است
حیوانات گم‌شده
گم‌شده
اگر این حیوان را پیدا کرده‌اید، با صاحبش تماس بگیرید.
سوابق سلامت
واکسن
مراجعه به دامپزشک
دارو
جزئیات
تاریخ
تاریخ بعدی
افزودن
فقط شما این سوابق را می‌بینید.
این صفحه وجود ندارد.
نام را بنویسید.
این عکس قابل استفاده نیست. عکس JPG یا PNG انتخاب کنید.
می‌توانید تا 5 حیوان اضافه کنید.
دوباره وارد شوید.
جزئیات و تاریخ را بنویسید.
هیچ حیوانی گم‌شده ثبت نشده است.
بازار
خدمات، کارها و کالاهای فروشی
خدمات
کارها
برای فروش
خدمتی ارائه می‌دهم
برای کاری کسی را می‌خواهم
چیزی می‌فروشم
افزودن آگهی
آگهی‌های من
عنوان آگهی
قیمت
دسته
طراحی
برنامه‌نویسی
نویسندگی
ترجمه
بازاریابی
الکترونیک
خانه و باغ
پوشاک
راه تماس
دست‌کم یک راه تماس بنویسید.
فقط اعضای واردشده اطلاعات تماس شما را می‌بینند.
برای دیدن اطلاعات تماس وارد شوید.
HTMLCOIN پولی نگه نمی‌دارد و آگهی‌ها را بررسی نمی‌کند. به فرد ناشناس پیش‌پرداخت ندهید.
چیز غیرقانونی، سلاح، مواد مخدر، محتوای بزرگسالان یا پیشنهاد سرمایه‌گذاری نگذارید.
هنوز آگهی‌ای اینجا نیست.
جستجو
می‌توانید تا 10 آگهی اضافه کنید.
آگهی پس از 60 روز خودبه‌خود بسته می‌شود.
عنوان و توضیح را بنویسید.
قیمت توافقی
سفارش‌ها و گفتگوها
در انتظار پاسخ
در حال انجام
پایان‌یافته علامت خورده
تکمیل شد
لغو شد
پذیرفتن
رد کردن
علامت زدن به‌عنوان پایان‌یافته
تأیید تکمیل
لغو این سفارش
هنوز چیزی اینجا نیست.
این کار برگشت‌پذیر نیست. ادامه می‌دهید؟
فقط پس از دریافت کار یا کالا تأیید کنید.
به این عضو امتیاز دهید
همه می‌توانند نظر شما را بخوانند.
ستاره‌ها
یک نظر کوتاه بنویسید
ارسال نظر
این سفارش بسته است.
سفارش این خدمت
درخواست برای این کار
درخواست خرید
پیام شما یک گفتگو باز می‌کند. عضو دیگر می‌تواند بپذیرد یا رد کند.
نظرها
هنوز نظری نیست.
این نظرها را اعضا می‌نویسند. HTMLCOIN آن‌ها را بررسی نمی‌کند.
نمی‌توانید آگهی خودتان را سفارش دهید.
شما اینجا یک سفارش باز دارید.
یک پیام بنویسید.
سفارش تغییر کرده است. دوباره آن را باز کنید.
سفارش تغییر کرده است.
دریافت خبر سفارش‌ها در تلگرام
باز کردن تلگرام
هشدار فقط می‌گوید که خبری هست و هرگز متن پیام را نشان نمی‌دهد.
هشدار سفارش‌ها روشن است. وقتی سفارشی تغییر کند یا پیامی برسد به شما می‌نویسم. برای خاموش کردن /alerts را بفرستید.
هشدار سفارش‌ها خاموش است.
در سفارش‌های HTMLCOIN شما خبر تازه‌ای هست.
این پیوند منقضی شده است. «سفارش‌ها و گفتگوها» را باز کنید و دوباره امتحان کنید.
هشدار سفارش‌ها
پیوستن به این دور
شما در این دور هستید
{0} از 10 بازیکن
چرخ با پیوستن 10 بازیکن می‌چرخد، یا 10 دقیقه پس از بازیکن دوم.
دور {0}
بازیکنان
جای {0}
برندگان اخیر
هنوز دوری تمام نشده است.
تبریک!
شما برنده شدید!
{0} برنده دور {1} شد.
دورهای رایگان برای سرگرمی است. نه هزینه ورود دارد و نه جایزه. دورهای HTMLCOIN باز نیست.
وقتی بپیوندید همه نشانی کیف پول شما را می‌بینند.
بررسی نتیجه
نتیجه درست است.
نتیجه همخوانی ندارد. لطفاً به پشتیبانی بگویید.
برنده چگونه انتخاب می‌شود
پیش از باز شدن دور، یک عدد محرمانه را قفل می‌کنیم و اثر انگشت آن را نشان می‌دهیم. برنده از همان عدد و فهرست بازیکنان به دست می‌آید، پس مرورگر شما می‌تواند بعداً نتیجه را بررسی کند.
چرخ تا {0} دیگر می‌چرخد
شما برنده دور {0} چرخ شانس شدید!
این دور رایگان بود، پس جایزه‌ای ندارد.
دور بعد
رأی‌گیری
پیشنهاد بدهید و با کیف پول خود رأی دهید.
پیشنهاد تازه
باز برای رأی‌گیری
رأی‌گیری پایان یافت
تیم آن را نپذیرفت
پایان در {0}
{0} کیف پول رأی داده‌اند
بله
خیر
ممتنع
رأی شما
امضا و رأی دادن
یک پاسخ را انتخاب کنید.
رأی شما ثبت شد. تا پایان می‌توانید آن را تغییر دهید.
نشانی، موجودی و رأی شما برای همه دیده می‌شود.
وزن هر رأی برابر موجودی HTML در بلوک {0} است.
موجودی‌ها وقتی شمرده می‌شوند که گره ما به این بلوک برسد.
هر کیف پول حداکثر {0} HTML شمرده می‌شود. دست‌کم {1} کیف پول دارای HTML باید رأی دهند.
نتیجه: {0}
تعداد کافی کیف پول رأی نداده‌اند.
رأی‌ها برابر شد.
تیم تصمیم می‌گیرد نتیجه چگونه اجرا شود. خود رأی هیچ کوینی را جابه‌جا نمی‌کند.
درباره چه چیزی باید تصمیم گرفت؟
گزینه‌ها، هر خط یکی. برای بله، خیر و ممتنع خالی بگذارید.
روزهای رأی‌گیری
ارسال پیشنهاد
تیم پیش از باز شدن رأی‌گیری پیشنهاد را بررسی می‌کند.
هنوز پیشنهادی نیست.
رأی‌گیری درباره این پیشنهاد بسته است.
شما 2 پیشنهاد در انتظار دارید.
چه کسانی رأی دادند
از 2 تا 6 گزینه متفاوت استفاده کنید.
همه رأی‌ها با امضا
سکوی عرضه
پس از بررسی پروژه توسط تیم، توکن HRC20 خود را بسازید.
توکن تازه
توکن‌های من
نام توکن
نماد
رقم‌های اعشار
همه توکن‌ها به کیف پول شما می‌رود. عرضه ثابت است: هیچ‌کس نمی‌تواند بیشتر بسازد، انتقال را متوقف کند یا توکن‌ها را پس بگیرد.
ارسال برای بررسی
توکنی را فقط به این دلیل که اینجا فهرست شده نخرید. توکن‌ها ممکن است همه ارزش خود را از دست بدهند.
هنوز ساخته نشده
توکن ساخته شد
در انتظار شبکه
ساخت توکن
ساخت توکن وقتی باز می‌شود که گره ما کپی زنجیره را تمام کند.
کارمزد تیم
کارمزد شبکه، حداکثر
پرداخت شما
گاز استفاده‌نشده پس از چند بلوک به کیف پول شما برمی‌گردد.
کیف پول شما HTML کافی ندارد.
حداکثر 3 پروژه باز می‌توانید داشته باشید.
برای نام از 3 تا 30 حرف انگلیسی یا رقم استفاده کنید.
برای نماد از 2 تا 8 حرف انگلیسی یا رقم استفاده کنید.
این نماد قبلاً استفاده شده است.
عرضه را به صورت عدد صحیح بنویسید.
آخرین تلاش ناموفق بود. توکنی ساخته نشد، اما کارمزد شبکه مصرف شد.
هنوز توکنی اینجا نیست.
کد منبع قرارداد
سازنده
شبکه این را نپذیرفت. توکنی ساخته نشد.
پس از هر تغییر، تیم پروژه را دوباره بررسی می‌کند.
ویرایش
به‌زودی
سکوی عرضه را به HTMLCOIN می‌آوریم. توکن‌های HRC20 تازه از اینجا آغاز می‌شوند.
هر کسی می‌تواند توکنی را شرح دهد: نام، نماد، عرضه و هدف.
تیم هر پروژه را پیش از نمایش بررسی می‌کند.
همراه سکوی عرضه یک DAO آغاز می‌کنیم، یعنی سازمان خودگردان غیرمتمرکز. جامعه با هم درباره HTMLCOIN تصمیم می‌گیرد.
اعضا درباره آینده HTMLCOIN پیشنهاد می‌دهند.
با کیف پول خود رأی می‌دهید. رایگان است و هیچ کوینی جابه‌جا نمی‌شود.
HTML بیشتر به رأی وزن بیشتری می‌دهد، با سقفی برای هر کیف پول.
هر رأی امضاشده و همگانی است، پس هر کسی می‌تواند نتیجه را بررسی کند.
تاریخ گشایش در خبرها اعلام می‌شود.
به‌زودی: سکوی عرضه و DAO در HTMLCOIN
چه چیزهایی در هاب HTMLCOIN آماده است
کیف پول: کیف پول قدیمی را باز کنید یا یکی تازه بسازید و موجودی HTML و HRC20 را ببینید.
بازار: خدمت ارائه دهید، کار پیدا کنید و کالا بفروشید، با سفارش، گفتگوی خصوصی و نظر.
کارت دیجیتال و پرونده حیوان خانگی با پیوند و کد QR.
چرخ شانس: دورهای رایگان با اعضای دیگر.
ربات تلگرام: کل هاب مانند یک برنامه، با موجودی و هشدار سفارش.
کتاب راهنما، جستجو در سایت، سپیدنامه و پشتیبانی، به 18 زبان.
گره ما زنجیره را کپی می‌کند. ارسال کوین پس از آزمایش باز می‌شود.
کتاب راهنما
جستجو در راهنما، صفحه‌ها، توکن‌ها و آگهی‌ها
چیزی پیدا نشد. واژه دیگری را امتحان کنید یا از پشتیبانی بپرسید.
بیشتر بخوانید
خبر خوب: زنجیره HTMLCOIN در حال کار است
گره‌های دیگر به کار ادامه دادند. در 25 دسامبر 2026 شبکه از بلوک 4,357,620 گذشت و هنوز تقریباً هر دقیقه بلوک تازه‌ای می‌رسد.
ما فقط چند گره به‌روز را می‌شناسیم. زنجیره به گره‌ها، ماینرها و سهام‌گذاران مستقل بیشتری نیاز دارد.
ارسال HTML
ارسال به این نشانی
مبلغ به HTML
ارسال همه
جزئیات را بررسی کنید
کارمزد شبکه
ارسال شد. با رسیدن بلوک‌های بعدی تأیید می‌شود.
شماره تراکنش
کمترین مبلغ 0.01 HTML است.
مبلغ را به صورت عدد بنویسید، مثلاً 12.5.
شبکه این را نپذیرفت. هیچ کوینی ارسال نشد.
نشانی را با دقت بررسی کنید. کوین‌هایی که به نشانی اشتباه بروند برنمی‌گردند.
پاسخ نرسید. پیش از تلاش دوباره موجودی خود را ببینید.
کوین‌های شما در بخش‌های کوچک زیادی است. مبلغ کمتری بفرستید.
بقیه کوین‌های شما با بلوک بعدی برمی‌گردد.
توکن‌های فهرست‌شده
همه توکن‌های HRC20 زنجیره
هر کسی می‌تواند با هر نامی توکن بسازد. پیش از اعتماد، قرارداد را مقایسه کنید.
بررسی‌نشده
کیف پول‌هایی که از آن استفاده کرده‌اند
توکن خود را فهرست کنید
قرارداد توکن
کارمزد فهرست شدن
تیم نخست توکن را بررسی می‌کند. کارمزد را فقط پس از آن می‌پردازید.
پرداخت کارمزد و فهرست کردن
فهرست شد
در انتظار پرداخت شما
این توکن در زنجیره پیدا نشد.
این توکن از قبل فهرست شده است.
جستجو با نام، نماد یا قرارداد
نمایش بیشتر
آمار
تازه‌ترین بلوک: {0}
سهام‌گذاری
همین امروز می‌توانید با کیف پول رومیزی HTMLCOIN سهام‌گذاری کنید: آن را باز و برای سهام‌گذاری بدون قفل نگه دارید. سهام‌گذاری از این کیف پول به به‌روزرسانی شبکه نیاز دارد که در حال آماده کردن آن هستیم.
فهرست شدن رایگان است. تیم نخست هر توکن را بررسی می‌کند.
`;var Gt=`Inicio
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
Puedes recibir y ver monedas. El envío aún no está abierto. No traigas grandes cantidades todavía.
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
Usar una clave privada (WIF)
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
El envío aún no está abierto. Primero lo estamos probando.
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
Aún no hay noticias.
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
Conectar monedero
Pulsa el botón, abre tu monedero y toca "Conectar con el bot". Tus claves se quedan en tu dispositivo.
Conectar con el bot
Conectado. Ya puedes volver al chat.
Monedero conectado
Este botón ha caducado. Envía /login otra vez.
No se encontraron tokens HRC20 en esta dirección.
Otros tokens, no revisados por el equipo
La búsqueda de tokens sigue en marcha, así que pueden faltar algunos.
Conecta tu monedero
Saldo de HTML y tokens
Todos tus tokens HRC20
Detalles de un token
Muestra la dirección conectada
Desconecta el monedero
Envía primero /login o una dirección que empiece por H.
Tarjeta
Mascotas
Entra con tu monedero
Tu monedero firma un mensaje breve para demostrar que la dirección es tuya. No se mueven monedas ni se paga comisión.
Entrar
Salir
Primero crea o abre un monedero.
Tarjeta digital
Comparte tus datos de contacto con un enlace o código QR.
Guarda su historial de salud y crea una página que ayude si se pierde.
Cualquiera con el enlace puede ver esta página. Añade solo lo que quieras compartir.
Foto
Quitar foto
Nombre
Trabajo o cargo
Empresa
Sobre mí
Teléfono
Correo
Sitio web
Ciudad
Enlace de la tarjeta
Usa de 3 a 40 letras minúsculas, números o guiones.
Este enlace ya está ocupado.
Color
Mostrar mi dirección HTMLCOIN
Guardar
Guardado
Ver página
Copiar enlace
Borrar
¿Borrar para siempre?
Guardar contacto
Llamar
Denunciar esta página
Añadir mascota
Animal
Perro
Gato
Pájaro
Conejo
Caballo
Raza
Fecha de nacimiento
Mostrar mi teléfono en la página de la mascota
Esta mascota está perdida
Mascotas perdidas
PERDIDA
Si encontraste esta mascota, contacta con su dueño.
Historial de salud
Vacuna
Visita al veterinario
Medicina
Detalles
Fecha
Próxima fecha
Añadir
Solo tú puedes ver este historial.
Esta página no existe.
Escribe un nombre.
No se puede usar esta foto. Elige una imagen JPG o PNG.
Puedes añadir hasta 5 mascotas.
Vuelve a entrar.
Escribe los detalles y una fecha.
No hay mascotas marcadas como perdidas.
Mercado
Servicios, trabajos y artículos en venta
Servicios
Trabajos
En venta
Ofrezco un servicio
Necesito a alguien para un trabajo
Vendo algo
Añadir anuncio
Mis anuncios
Título
Precio
Categoría
Diseño
Programación
Redacción
Traducción
Marketing
Electrónica
Casa y jardín
Ropa
Contacto
Escribe al menos una forma de contactarte.
Solo los miembros que han entrado ven tus datos de contacto.
Entra para ver los datos de contacto.
HTMLCOIN no guarda pagos ni revisa los anuncios. No pagues por adelantado a un desconocido.
No publiques nada ilegal, armas, drogas, contenido para adultos ni ofertas de inversión.
Aún no hay anuncios aquí.
Buscar
Puedes añadir hasta 10 anuncios.
El anuncio se cierra solo después de 60 días.
Escribe un título y una descripción.
Precio a convenir
Pedidos y chats
Esperando respuesta
En curso
Marcado como terminado
Completado
Cancelado
Aceptar
Rechazar
Marcar como terminado
Confirmar que está completo
Cancelar este pedido
Aún no hay nada aquí.
Esto no se puede deshacer. ¿Continuar?
Confirma solo después de recibir el trabajo o el artículo.
Valorar a este miembro
Todos pueden leer tu reseña.
Estrellas
Escribe una reseña corta
Enviar reseña
Este pedido está cerrado.
Pedir este servicio
Postularme a este trabajo
Preguntar para comprar
Tu mensaje abre un chat. El otro miembro puede aceptar o rechazar.
Reseñas
Aún no hay reseñas.
Los miembros escriben estas reseñas. HTMLCOIN no las verifica.
No puedes pedir tu propio anuncio.
Ya tienes un pedido abierto aquí.
Escribe un mensaje.
El pedido ha cambiado. Ábrelo de nuevo.
El pedido ha cambiado.
Recibir avisos de pedidos en Telegram
Abrir Telegram
El aviso solo dice que hay novedades. Nunca muestra el mensaje.
Los avisos de pedidos están activados. Te escribiré cuando cambie un pedido o llegue un mensaje. Envía /alerts para desactivarlos.
Los avisos de pedidos están desactivados.
Hay novedades en tus pedidos de HTMLCOIN.
Este enlace ha caducado. Abre "Pedidos y chats" e inténtalo de nuevo.
Avisos de pedidos
Unirme a esta ronda
Estás en esta ronda
{0} de 10 jugadores
La rueda gira cuando hay 10 jugadores, o 10 minutos después del segundo.
Ronda {0}
Jugadores
Lugar {0}
Últimos ganadores
Aún no ha terminado ninguna ronda.
¡Felicidades!
¡Has ganado!
{0} ganó la ronda {1}.
Rondas gratis para divertirse. No hay entrada que pagar ni premio. Las rondas con HTMLCOIN no están abiertas.
Todos pueden ver la dirección de tu monedero cuando te unes.
Comprobar el resultado
El resultado es correcto.
El resultado no coincide. Avisa a soporte.
Cómo se elige al ganador
Antes de abrir una ronda fijamos un número secreto y mostramos su huella. El ganador sale de ese número y de la lista de jugadores, así tu navegador puede comprobar el resultado después.
La rueda gira en {0}
¡Has ganado la ronda {0} de Lucky Spin!
Fue una ronda gratis, así que no hay premio.
Siguiente ronda
Votación
Haz propuestas y vota con tu monedero.
Nueva propuesta
Abierta a votación
La votación ha terminado
No aceptada por el equipo
Termina el {0}
Han votado {0} monederos
Sí
No
Abstención
Tu voto
Firmar y votar
Elige una respuesta.
Tu voto está guardado. Puedes cambiarlo hasta el final.
Tu dirección, saldo y voto son públicos.
Cada voto cuenta con el saldo de HTML en el bloque {0}.
Los saldos se cuentan cuando nuestro nodo llegue a este bloque.
Un monedero cuenta como máximo {0} HTML. Deben votar al menos {1} monederos con HTML.
Resultado: {0}
No han votado suficientes monederos.
La votación está empatada.
El equipo decide cómo aplicar el resultado. El voto en sí no mueve monedas.
¿Qué hay que decidir?
Opciones, una por línea. Déjalo vacío para Sí, No y Abstención.
Días de votación
Enviar propuesta
El equipo revisa la propuesta antes de abrir la votación.
Aún no hay propuestas.
La votación de esta propuesta está cerrada.
Ya tienes 2 propuestas en espera.
Quién ha votado
Usa de 2 a 6 opciones distintas.
Todos los votos con firmas
Lanzamientos
Crea tu propio token HRC20 cuando el equipo haya revisado tu proyecto.
Nuevo token
Mis tokens
Nombre del token
Símbolo
Decimales
Todos los tokens van a tu monedero. El suministro es fijo: nadie puede crear más, parar las transferencias ni recuperar tokens.
Enviar a revisión
No compres un token solo porque aparece aquí. Los tokens pueden perder todo su valor.
Aún sin crear
Token creado
Esperando a la red
Crear el token
La creación de tokens se abre cuando nuestro nodo termine de copiar la cadena.
Comisión del equipo
Comisión de red, como máximo
Pagas
El gas no usado vuelve a tu monedero tras algunos bloques.
Tu monedero no tiene suficiente HTML.
Puedes tener hasta 3 proyectos abiertos.
Usa de 3 a 30 letras inglesas o números para el nombre.
Usa de 2 a 8 letras inglesas o números para el símbolo.
Este símbolo ya está en uso.
Escribe el suministro como número entero.
El último intento falló. No se creó ningún token, pero se gastó la comisión de red.
Aún no hay tokens aquí.
Código fuente del contrato
Creador
La red no aceptó esto. No se creó ningún token.
Tras un cambio, el equipo revisa el proyecto de nuevo.
Editar
Próximamente
Traemos una plataforma de lanzamientos a HTMLCOIN. Los nuevos tokens HRC20 empezarán aquí.
Cualquiera puede describir un token: nombre, símbolo, suministro y propósito.
El equipo revisa cada proyecto antes de que aparezca.
Junto con los lanzamientos iniciaremos una DAO, una organización autónoma descentralizada. La comunidad decidirá unida sobre HTMLCOIN.
Los miembros hacen propuestas sobre el futuro de HTMLCOIN.
Votas con tu monedero. Es gratis y no se mueve ninguna moneda.
Más HTML da más peso al voto, con un límite por monedero.
Cada voto está firmado y es público, así que cualquiera puede comprobar el resultado.
La fecha de apertura se anunciará en las noticias.
Próximamente: lanzamientos y DAO de HTMLCOIN
Qué está listo en el HTMLCOIN Hub
Monedero: abre el antiguo o crea uno nuevo, y mira tus saldos de HTML y HRC20.
Mercado: ofrece servicios, busca trabajo y vende artículos, con pedidos, chat privado y reseñas.
Tarjeta digital y perfiles de mascotas con enlace y código QR.
Lucky Spin: rondas gratis con otros miembros.
Bot de Telegram: todo el hub como una app, con saldos y avisos de pedidos.
Un libro de ayuda, buscador, libro blanco y soporte, en 18 idiomas.
Nuestro nodo está copiando la cadena. El envío de monedas se abre cuando lo hayamos probado.
Libro de ayuda
Busca en ayuda, páginas, tokens y anuncios
No se encontró nada. Prueba otra palabra o pregunta a soporte.
Leer más
Buenas noticias: la cadena de HTMLCOIN funciona
Otros nodos siguieron trabajando. El 25 de diciembre de 2026 la red pasó del bloque 4,357,620, y sigue llegando un bloque nuevo cada minuto más o menos.
Solo conocemos unos pocos nodos al día. La cadena necesita más nodos, mineros y stakers independientes.
Enviar HTML
Enviar a esta dirección
Cantidad en HTML
Enviar todo
Revisa los detalles
Comisión de red
Enviado. Se confirma cuando lleguen los próximos bloques.
Número de transacción
La cantidad mínima es 0.01 HTML.
Escribe la cantidad como número, por ejemplo 12.5.
La red no aceptó esto. No se enviaron monedas.
Revisa bien la dirección. Las monedas enviadas a una dirección equivocada no vuelven.
Se perdió la respuesta. Mira tu saldo antes de volver a intentarlo.
Tus monedas están en muchas partes pequeñas. Envía una cantidad menor.
El resto de tus monedas vuelve con el próximo bloque.
Tokens listados
Todos los tokens HRC20 de la cadena
Cualquiera puede crear un token con cualquier nombre. Compara el contrato antes de confiar.
Sin revisar
Monederos que lo usaron
Lista tu token
Contrato del token
Tarifa de listado
El equipo revisa primero el token. Pagas la tarifa solo después.
Pagar la tarifa y listarlo
Listado
Esperando tu pago
Este token no se encontró en la cadena.
Este token ya está listado.
Busca por nombre, símbolo o contrato
Ver más
Estadísticas
Bloque más reciente: {0}
Staking
Ya puedes hacer staking con el monedero de escritorio de HTMLCOIN: mantenlo abierto y desbloqueado para staking. Hacerlo desde este monedero requiere una actualización de la red que estamos preparando.
El listado es gratis. El equipo revisa primero cada token.
`;var Yt=`Início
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
Você pode receber e ver moedas. O envio ainda não está aberto. Não traga grandes quantias por enquanto.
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
Usar uma chave privada (WIF)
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
O envio ainda não está aberto. Estamos testando primeiro.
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
Ainda não há notícias.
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
Conectar carteira
Toque no botão, abra sua carteira e toque em "Conectar ao bot". Suas chaves ficam no seu aparelho.
Conectar ao bot
Conectado. Você já pode voltar ao chat.
Carteira conectada
Este botão expirou. Envie /login de novo.
Nenhum token HRC20 foi encontrado neste endereço.
Outros tokens, não verificados pela equipe
A busca de tokens ainda está em andamento, então alguns podem faltar.
Conecte sua carteira
Saldo de HTML e tokens
Todos os seus tokens HRC20
Detalhes de um token
Mostra o endereço conectado
Desconecta a carteira
Envie /login primeiro ou um endereço que comece com H.
Cartão
Pets
Entre com sua carteira
Sua carteira assina uma mensagem curta para provar que o endereço é seu. Nenhuma moeda sai e não há taxa.
Entrar
Sair
Primeiro crie ou abra uma carteira.
Cartão digital
Compartilhe seus contatos com um link ou QR code.
Guarde o histórico de saúde e crie uma página que ajude se o pet se perder.
Qualquer pessoa com o link pode ver esta página. Coloque só o que quiser compartilhar.
Foto
Remover foto
Nome
Trabalho ou cargo
Empresa
Sobre
Telefone
E-mail
Site
Cidade
Link do cartão
Use de 3 a 40 letras minúsculas, números ou hifens.
Este link já está em uso.
Cor
Mostrar meu endereço HTMLCOIN
Salvar
Salvo
Ver página
Copiar link
Apagar
Apagar para sempre?
Salvar contato
Ligar
Denunciar esta página
Adicionar pet
Animal
Cachorro
Gato
Pássaro
Coelho
Cavalo
Raça
Data de nascimento
Mostrar meu telefone na página do pet
Este pet está perdido
Pets perdidos
PERDIDO
Se você encontrou este pet, fale com o dono.
Histórico de saúde
Vacina
Consulta veterinária
Remédio
Detalhes
Data
Próxima data
Adicionar
Só você pode ver este histórico.
Esta página não existe.
Escreva um nome.
Esta foto não pode ser usada. Escolha uma imagem JPG ou PNG.
Você pode adicionar até 5 pets.
Entre novamente.
Escreva os detalhes e uma data.
Nenhum pet está marcado como perdido.
Mercado
Serviços, trabalhos e itens à venda
Serviços
Trabalhos
À venda
Ofereço um serviço
Preciso de alguém para um trabalho
Estou vendendo algo
Adicionar anúncio
Meus anúncios
Título
Preço
Categoria
Design
Programação
Redação
Tradução
Marketing
Eletrônicos
Casa e jardim
Roupas
Contato
Escreva pelo menos uma forma de contato.
Só membros que entraram veem seus dados de contato.
Entre para ver os dados de contato.
A HTMLCOIN não guarda pagamentos nem verifica anúncios. Não pague adiantado a um desconhecido.
Não anuncie nada ilegal, armas, drogas, conteúdo adulto ou ofertas de investimento.
Ainda não há anúncios aqui.
Buscar
Você pode adicionar até 10 anúncios.
O anúncio fecha sozinho depois de 60 dias.
Escreva um título e uma descrição.
Preço a combinar
Pedidos e conversas
Aguardando resposta
Em andamento
Marcado como terminado
Concluído
Cancelado
Aceitar
Recusar
Marcar como terminado
Confirmar que está concluído
Cancelar este pedido
Ainda não há nada aqui.
Isto não pode ser desfeito. Continuar?
Confirme somente depois de receber o trabalho ou o item.
Avaliar este membro
Todos podem ler sua avaliação.
Estrelas
Escreva uma avaliação curta
Enviar avaliação
Este pedido está fechado.
Pedir este serviço
Candidatar-me a este trabalho
Perguntar para comprar
Sua mensagem abre uma conversa. O outro membro pode aceitar ou recusar.
Avaliações
Ainda não há avaliações.
Os membros escrevem estas avaliações. A HTMLCOIN não as verifica.
Você não pode pedir o seu próprio anúncio.
Você já tem um pedido aberto aqui.
Escreva uma mensagem.
O pedido mudou. Abra-o novamente.
O pedido mudou.
Receber avisos de pedidos no Telegram
Abrir o Telegram
O aviso só diz que há novidades. Ele nunca mostra a mensagem.
Os avisos de pedidos estão ligados. Vou escrever quando um pedido mudar ou chegar uma mensagem. Envie /alerts para desligá-los.
Os avisos de pedidos estão desligados.
Há novidades nos seus pedidos da HTMLCOIN.
Este link expirou. Abra "Pedidos e conversas" e tente de novo.
Avisos de pedidos
Entrar nesta rodada
Você está nesta rodada
{0} de 10 jogadores
A roda gira quando houver 10 jogadores, ou 10 minutos depois do segundo.
Rodada {0}
Jogadores
Lugar {0}
Últimos vencedores
Nenhuma rodada terminou ainda.
Parabéns!
Você ganhou!
{0} ganhou a rodada {1}.
Rodadas grátis por diversão. Não há taxa de entrada nem prêmio. As rodadas com HTMLCOIN não estão abertas.
Todos podem ver o endereço da sua carteira quando você entra.
Conferir o resultado
O resultado está correto.
O resultado não confere. Avise o suporte.
Como o vencedor é escolhido
Antes de abrir uma rodada, travamos um número secreto e mostramos a impressão digital dele. O vencedor sai desse número e da lista de jogadores, então o seu navegador pode conferir o resultado depois.
A roda gira em {0}
Você ganhou a rodada {0} do Lucky Spin!
Foi uma rodada grátis, então não há prêmio.
Próxima rodada
Votação
Faça propostas e vote com sua carteira.
Nova proposta
Aberta para votação
A votação terminou
Não aceita pela equipe
Termina em {0}
{0} carteiras votaram
Sim
Não
Abstenção
Seu voto
Assinar e votar
Escolha uma resposta.
Seu voto foi salvo. Você pode mudá-lo até o fim.
Seu endereço, saldo e voto são públicos.
Cada voto conta com o saldo de HTML no bloco {0}.
Os saldos são contados quando nosso nó chegar a este bloco.
Uma carteira conta no máximo {0} HTML. Pelo menos {1} carteiras com HTML precisam votar.
Resultado: {0}
Poucas carteiras votaram.
A votação terminou empatada.
A equipe decide como aplicar o resultado. O voto em si não move moedas.
O que deve ser decidido?
Opções, uma por linha. Deixe vazio para Sim, Não e Abstenção.
Dias de votação
Enviar proposta
A equipe verifica a proposta antes de abrir a votação.
Ainda não há propostas.
A votação desta proposta está encerrada.
Você já tem 2 propostas em espera.
Quem votou
Use de 2 a 6 opções diferentes.
Todos os votos com assinaturas
Lançamentos
Crie seu próprio token HRC20 depois que a equipe verificar seu projeto.
Novo token
Meus tokens
Nome do token
Símbolo
Casas decimais
Todos os tokens vão para a sua carteira. A oferta é fixa: ninguém pode criar mais, parar transferências ou tomar tokens de volta.
Enviar para análise
Não compre um token só porque ele está listado aqui. Tokens podem perder todo o valor.
Ainda não criado
Token criado
Aguardando a rede
Criar o token
A criação de tokens abre quando nosso nó terminar de copiar a cadeia.
Taxa da equipe
Taxa de rede, no máximo
Você paga
O gás não usado volta para a sua carteira após alguns blocos.
Sua carteira não tem HTML suficiente.
Você pode ter até 3 projetos abertos.
Use de 3 a 30 letras inglesas ou números no nome.
Use de 2 a 8 letras inglesas ou números no símbolo.
Este símbolo já está em uso.
Escreva a oferta como número inteiro.
A última tentativa falhou. Nenhum token foi criado, mas a taxa de rede foi gasta.
Ainda não há tokens aqui.
Código-fonte do contrato
Criador
A rede não aceitou isto. Nenhum token foi criado.
Depois de uma mudança, a equipe verifica o projeto de novo.
Editar
Em breve
Vamos trazer uma plataforma de lançamentos para a HTMLCOIN. Novos tokens HRC20 começarão aqui.
Qualquer pessoa pode descrever um token: nome, símbolo, oferta e finalidade.
A equipe verifica cada projeto antes de ele aparecer.
Junto com os lançamentos, vamos iniciar uma DAO, uma organização autônoma descentralizada. A comunidade decidirá unida sobre a HTMLCOIN.
Os membros fazem propostas sobre o futuro da HTMLCOIN.
Você vota com sua carteira. É grátis e nenhuma moeda se move.
Mais HTML dá mais peso ao voto, com um limite por carteira.
Cada voto é assinado e público, então qualquer pessoa pode conferir o resultado.
A data de abertura será anunciada nas notícias.
Em breve: lançamentos e DAO da HTMLCOIN
O que está pronto no HTMLCOIN Hub
Carteira: abra a antiga ou crie uma nova e veja seus saldos de HTML e HRC20.
Mercado: ofereça serviços, encontre trabalho e venda itens, com pedidos, conversa privada e avaliações.
Cartão digital e perfis de pets com link e código QR.
Lucky Spin: rodadas grátis com outros membros.
Bot do Telegram: todo o hub como um app, com saldos e avisos de pedidos.
Um livro de ajuda, busca no site, white paper e suporte, em 18 idiomas.
Nosso nó está copiando a cadeia. O envio de moedas abre depois que testarmos.
Livro de ajuda
Busque em ajuda, páginas, tokens e anúncios
Nada encontrado. Tente outra palavra ou pergunte ao suporte.
Ler mais
Boa notícia: a cadeia da HTMLCOIN está funcionando
Outros nós continuaram trabalhando. Em 25 de dezembro de 2026 a rede passou do bloco 4,357,620, e um novo bloco ainda chega a cada minuto, mais ou menos.
Conhecemos apenas alguns nós atualizados. A cadeia precisa de mais nós, mineradores e stakers independentes.
Enviar HTML
Enviar para este endereço
Valor em HTML
Enviar tudo
Confira os detalhes
Taxa de rede
Enviado. Será confirmado quando os próximos blocos chegarem.
Número da transação
O menor valor é 0.01 HTML.
Escreva o valor como número, por exemplo 12.5.
A rede não aceitou isto. Nenhuma moeda foi enviada.
Confira bem o endereço. Moedas enviadas a um endereço errado não voltam.
A resposta se perdeu. Veja seu saldo antes de tentar de novo.
Suas moedas estão em muitas partes pequenas. Envie um valor menor.
O resto das suas moedas volta com o próximo bloco.
Tokens listados
Todos os tokens HRC20 da cadeia
Qualquer pessoa pode criar um token com qualquer nome. Compare o contrato antes de confiar.
Não verificado
Carteiras que o usaram
Liste seu token
Contrato do token
Taxa de listagem
A equipe verifica o token primeiro. Você paga a taxa só depois disso.
Pagar a taxa e listar
Listado
Aguardando seu pagamento
Este token não foi encontrado na cadeia.
Este token já está listado.
Busque por nome, símbolo ou contrato
Mostrar mais
Estatísticas
Bloco mais recente: {0}
Staking
Você já pode fazer staking com a carteira de computador da HTMLCOIN: mantenha-a aberta e desbloqueada para staking. Fazer isso por esta carteira exige uma atualização da rede, que estamos preparando.
A listagem é grátis. A equipe verifica cada token primeiro.
`;var Wt=`Accueil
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
Vous pouvez recevoir et voir des pièces. L'envoi n'est pas encore ouvert. N'apportez pas encore de gros montants ici.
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
Utiliser une clé privée (WIF)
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
L'envoi n'est pas encore ouvert. Nous le testons d'abord.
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
Pas encore d'actualités.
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
Connecter le portefeuille
Appuyez sur le bouton, ouvrez votre portefeuille et touchez « Connecter au bot ». Vos clés restent sur votre appareil.
Connecter au bot
Connecté. Vous pouvez revenir à la discussion.
Portefeuille connecté
Ce bouton a expiré. Envoyez à nouveau /login.
Aucun jeton HRC20 trouvé à cette adresse.
Autres jetons, non vérifiés par l'équipe
La recherche de jetons est en cours, certains peuvent manquer.
Connecter votre portefeuille
Soldes HTML et jetons
Tous vos jetons HRC20
Détails d'un jeton
Afficher l'adresse connectée
Déconnecter le portefeuille
Envoyez d'abord /login, ou une adresse commençant par H.
Carte
Animaux
Connectez-vous avec votre portefeuille
Votre portefeuille signe un court message pour prouver que l'adresse est à vous. Aucune pièce ne bouge et il n'y a pas de frais.
Se connecter
Se déconnecter
Créez ou ouvrez d'abord un portefeuille.
Carte numérique
Partagez vos coordonnées avec un lien ou un QR code.
Gardez le carnet de santé et créez une page utile si l'animal se perd.
Toute personne ayant le lien peut voir cette page. N'ajoutez que ce que vous voulez partager.
Photo
Retirer la photo
Nom
Métier ou titre
Entreprise
À propos
Téléphone
E-mail
Site web
Ville
Lien de la carte
Utilisez 3 à 40 lettres minuscules, chiffres ou tirets.
Ce lien est déjà pris.
Couleur
Afficher mon adresse HTMLCOIN
Enregistrer
Enregistré
Voir la page
Copier le lien
Supprimer
Supprimer définitivement ?
Enregistrer le contact
Appeler
Signaler cette page
Ajouter un animal
Animal
Chien
Chat
Oiseau
Lapin
Cheval
Race
Date de naissance
Afficher mon numéro sur la page de l'animal
Cet animal est perdu
Animaux perdus
PERDU
Si vous avez trouvé cet animal, contactez son propriétaire.
Carnet de santé
Vaccin
Visite vétérinaire
Médicament
Détails
Date
Prochaine date
Ajouter
Vous seul pouvez voir ce carnet.
Cette page n'existe pas.
Écrivez un nom.
Cette photo ne convient pas. Choisissez une image JPG ou PNG.
Vous pouvez ajouter jusqu'à 5 animaux.
Reconnectez-vous.
Écrivez les détails et une date.
Aucun animal n'est signalé perdu.
Marché
Services, missions et objets à vendre
Services
Missions
À vendre
Je propose un service
Je cherche quelqu'un pour une mission
Je vends quelque chose
Ajouter une annonce
Mes annonces
Titre
Prix
Catégorie
Design
Programmation
Rédaction
Traduction
Marketing
Électronique
Maison et jardin
Vêtements
Contact
Indiquez au moins un moyen de vous contacter.
Seuls les membres connectés voient vos coordonnées.
Connectez-vous pour voir les coordonnées.
HTMLCOIN ne garde pas les paiements et ne vérifie pas les annonces. Ne payez pas d'avance un inconnu.
Ne proposez rien d'illégal, ni armes, drogues, contenu pour adultes ou offres d'investissement.
Pas encore d'annonce ici.
Rechercher
Vous pouvez ajouter jusqu'à 10 annonces.
Une annonce se ferme toute seule après 60 jours.
Écrivez un titre et une description.
Prix à convenir
Commandes et discussions
En attente d'une réponse
En cours
Marqué comme terminé
Achevé
Annulé
Accepter
Refuser
Marquer comme terminé
Confirmer que c'est achevé
Annuler cette commande
Rien ici pour le moment.
Cette action est définitive. Continuer ?
Confirmez seulement après avoir reçu le travail ou l'article.
Noter ce membre
Tout le monde peut lire votre avis.
Étoiles
Écrivez un court avis
Envoyer l'avis
Cette commande est fermée.
Commander ce service
Postuler à ce travail
Demander à acheter
Votre message ouvre une discussion. L'autre membre peut accepter ou refuser.
Avis
Pas encore d'avis.
Ces avis sont écrits par les membres. HTMLCOIN ne les vérifie pas.
Vous ne pouvez pas commander votre propre annonce.
Vous avez déjà une commande ouverte ici.
Écrivez un message.
La commande a changé. Ouvrez-la à nouveau.
La commande a changé.
Recevoir les alertes de commande sur Telegram
Ouvrir Telegram
L'alerte dit seulement qu'il y a du nouveau. Elle ne montre jamais le message.
Les alertes de commande sont activées. Je vous écrirai quand une commande change ou qu'un message arrive. Envoyez /alerts pour les désactiver.
Les alertes de commande sont désactivées.
Il y a du nouveau dans vos commandes HTMLCOIN.
Ce lien a expiré. Ouvrez « Commandes et discussions » et réessayez.
Alertes de commande
Rejoindre ce tour
Vous êtes dans ce tour
{0} joueurs sur 10
La roue tourne quand 10 joueurs sont là, ou 10 minutes après le deuxième.
Tour {0}
Joueurs
Place {0}
Derniers gagnants
Aucun tour n'est encore terminé.
Félicitations !
Vous avez gagné !
{0} a gagné le tour {1}.
Des tours gratuits pour s'amuser. Ni frais d'entrée ni prix. Les tours avec HTMLCOIN ne sont pas ouverts.
Tout le monde voit l'adresse de votre portefeuille quand vous participez.
Vérifier le résultat
Le résultat est correct.
Le résultat ne correspond pas. Prévenez l'assistance.
Comment le gagnant est choisi
Avant l'ouverture d'un tour, nous verrouillons un nombre secret et montrons son empreinte. Le gagnant vient de ce nombre et de la liste des joueurs ; votre navigateur peut donc vérifier le résultat ensuite.
La roue tourne dans {0}
Vous avez gagné le tour {0} de Lucky Spin !
C'était un tour gratuit, il n'y a donc pas de prix.
Tour suivant
Votes
Faites des propositions et votez avec votre portefeuille.
Nouvelle proposition
Vote ouvert
Le vote est terminé
Refusée par l'équipe
Se termine le {0}
{0} portefeuilles ont voté
Oui
Non
Abstention
Votre vote
Signer et voter
Choisissez une réponse.
Votre vote est enregistré. Vous pouvez le changer jusqu'à la fin.
Votre adresse, votre solde et votre vote sont publics.
Chaque vote compte avec le solde HTML au bloc {0}.
Les soldes seront comptés quand notre nœud atteindra ce bloc.
Un portefeuille compte pour {0} HTML au maximum. Au moins {1} portefeuilles avec des HTML doivent voter.
Résultat : {0}
Trop peu de portefeuilles ont voté.
Le vote est à égalité.
L'équipe décide comment appliquer le résultat. Le vote lui-même ne déplace aucune pièce.
Que faut-il décider ?
Choix, un par ligne. Laissez vide pour Oui, Non et Abstention.
Jours de vote
Envoyer la proposition
L'équipe vérifie la proposition avant l'ouverture du vote.
Pas encore de propositions.
Le vote sur cette proposition est fermé.
Vous avez déjà 2 propositions en attente.
Qui a voté
Indiquez de 2 à 6 choix différents.
Tous les votes avec signatures
Lancements
Créez votre propre jeton HRC20 une fois votre projet vérifié par l'équipe.
Nouveau jeton
Mes jetons
Nom du jeton
Symbole
Décimales
Tous les jetons vont dans votre portefeuille. L'offre est fixe : personne ne peut en créer d'autres, bloquer les transferts ou reprendre des jetons.
Envoyer pour vérification
N'achetez pas un jeton seulement parce qu'il figure ici. Les jetons peuvent perdre toute leur valeur.
Pas encore créé
Jeton créé
En attente du réseau
Créer le jeton
La création de jetons ouvrira quand notre nœud aura fini de copier la chaîne.
Frais de l'équipe
Frais de réseau, au maximum
Vous payez
Le gaz non utilisé revient dans votre portefeuille après quelques blocs.
Votre portefeuille n'a pas assez de HTML.
Vous pouvez avoir jusqu'à 3 projets ouverts.
Utilisez de 3 à 30 lettres anglaises ou chiffres pour le nom.
Utilisez de 2 à 8 lettres anglaises ou chiffres pour le symbole.
Ce symbole est déjà utilisé.
Écrivez l'offre en nombre entier.
Le dernier essai a échoué. Aucun jeton n'a été créé, mais les frais de réseau ont été dépensés.
Pas encore de jetons ici.
Code source du contrat
Créateur
Le réseau n'a pas accepté ceci. Aucun jeton n'a été créé.
Après un changement, l'équipe vérifie à nouveau le projet.
Modifier
Bientôt
Nous préparons une plateforme de lancement pour HTMLCOIN. Les nouveaux jetons HRC20 débuteront ici.
Chacun peut décrire un jeton : son nom, son symbole, son offre et son but.
L'équipe vérifie chaque projet avant qu'il n'apparaisse.
Avec les lancements, nous ouvrirons une DAO, une organisation autonome décentralisée. La communauté décidera ensemble de HTMLCOIN.
Les membres font des propositions sur l'avenir de HTMLCOIN.
Vous votez avec votre portefeuille. C'est gratuit et aucune pièce ne bouge.
Plus de HTML donne plus de poids au vote, avec une limite par portefeuille.
Chaque vote est signé et public, chacun peut donc vérifier le résultat.
La date d'ouverture sera annoncée dans les actualités.
Bientôt : les lancements et la DAO de HTMLCOIN
Ce qui est prêt dans le HTMLCOIN Hub
Portefeuille : ouvrez l'ancien ou créez-en un, et voyez vos soldes HTML et HRC20.
Marché : proposez des services, trouvez du travail et vendez, avec commandes, discussion privée et avis.
Carte numérique et profils d'animaux avec lien et code QR.
Lucky Spin : des tours gratuits avec d'autres membres.
Bot Telegram : tout le hub comme une application, avec soldes et alertes de commande.
Un livre d'aide, une recherche, un livre blanc et une assistance, en 18 langues.
Notre nœud copie la chaîne. L'envoi de pièces ouvrira une fois testé.
Livre d'aide
Chercher dans l'aide, les pages, les jetons et les annonces
Rien trouvé. Essayez un autre mot ou demandez à l'assistance.
Lire la suite
Bonne nouvelle : la chaîne HTMLCOIN fonctionne
D'autres nœuds ont continué. Le 25 décembre 2026, le réseau a dépassé le bloc 4,357,620, et un nouveau bloc arrive encore environ chaque minute.
Nous ne connaissons que quelques nœuds à jour. La chaîne a besoin de plus de nœuds, de mineurs et de stakers indépendants.
Envoyer des HTML
Envoyer à cette adresse
Montant en HTML
Tout envoyer
Vérifiez les détails
Frais de réseau
Envoyé. Ce sera confirmé à l'arrivée des prochains blocs.
Numéro de transaction
Le plus petit montant est 0.01 HTML.
Écrivez le montant en chiffres, par exemple 12.5.
Le réseau n'a pas accepté ceci. Aucune pièce n'a été envoyée.
Vérifiez bien l'adresse. Les pièces envoyées à une mauvaise adresse ne reviennent pas.
La réponse s'est perdue. Regardez votre solde avant de réessayer.
Vos pièces sont en beaucoup de petites parts. Envoyez un montant plus petit.
Le reste de vos pièces revient avec le prochain bloc.
Jetons référencés
Tous les jetons HRC20 de la chaîne
N'importe qui peut créer un jeton avec n'importe quel nom. Comparez le contrat avant de faire confiance.
Non vérifié
Portefeuilles qui l'ont utilisé
Référencer votre jeton
Contrat du jeton
Frais de référencement
L'équipe vérifie d'abord le jeton. Vous ne payez les frais qu'ensuite.
Payer les frais et le référencer
Référencé
En attente de votre paiement
Ce jeton n'a pas été trouvé sur la chaîne.
Ce jeton est déjà référencé.
Chercher par nom, symbole ou contrat
Afficher plus
Statistiques
Bloc le plus récent : {0}
Staking
Vous pouvez déjà staker avec le portefeuille de bureau HTMLCOIN : laissez-le ouvert et déverrouillé pour le staking. Le staking depuis ce portefeuille demande une mise à jour du réseau, que nous préparons.
Le référencement est gratuit. L'équipe vérifie d'abord chaque jeton.
`;var Jt=`Start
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
Sie können Coins empfangen und ansehen. Das Senden ist noch nicht offen. Bringen Sie noch keine großen Beträge hierher.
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
Privaten Schlüssel verwenden (WIF)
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
Das Senden ist noch nicht offen. Wir testen es zuerst.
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
Noch keine Neuigkeiten.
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
Wallet verbinden
Tippe auf den Knopf, öffne deine Wallet und tippe auf „Mit dem Bot verbinden“. Deine Schlüssel bleiben auf deinem Gerät.
Mit dem Bot verbinden
Verbunden. Du kannst zum Chat zurückkehren.
Wallet verbunden
Dieser Knopf ist abgelaufen. Sende /login noch einmal.
An dieser Adresse wurden keine HRC20-Token gefunden.
Andere Token, vom Team nicht geprüft
Die Token-Suche läuft noch, deshalb können einige fehlen.
Wallet verbinden
Guthaben in HTML und Token
Alle deine HRC20-Token
Einzelheiten zu einem Token
Verbundene Adresse zeigen
Wallet trennen
Sende zuerst /login oder eine Adresse, die mit H beginnt.
Karte
Haustiere
Mit deiner Wallet anmelden
Deine Wallet signiert eine kurze Nachricht und beweist so, dass die Adresse dir gehört. Es werden keine Coins bewegt und keine Gebühr gezahlt.
Anmelden
Abmelden
Erstelle oder öffne zuerst eine Wallet.
Digitale Karte
Teile deine Kontaktdaten mit einem Link oder QR-Code.
Führe Gesundheitseinträge und erstelle eine Seite, die hilft, wenn ein Tier verloren geht.
Jeder mit dem Link kann diese Seite sehen. Gib nur an, was du teilen möchtest.
Foto
Foto entfernen
Name
Beruf oder Titel
Firma
Über mich
Telefon
E-Mail
Website
Stadt
Link der Karte
Verwende 3 bis 40 Kleinbuchstaben, Ziffern oder Bindestriche.
Dieser Link ist schon vergeben.
Farbe
Meine HTMLCOIN-Adresse zeigen
Speichern
Gespeichert
Seite ansehen
Link kopieren
Löschen
Endgültig löschen?
Kontakt speichern
Anrufen
Diese Seite melden
Haustier hinzufügen
Tier
Hund
Katze
Vogel
Kaninchen
Pferd
Rasse
Geburtsdatum
Meine Telefonnummer auf der Tierseite zeigen
Dieses Tier ist vermisst
Vermisste Tiere
VERMISST
Wenn du dieses Tier gefunden hast, melde dich beim Besitzer.
Gesundheitseinträge
Impfung
Tierarztbesuch
Medikament
Einzelheiten
Datum
Nächstes Datum
Hinzufügen
Nur du kannst diese Einträge sehen.
Diese Seite gibt es nicht.
Schreibe einen Namen.
Dieses Foto geht nicht. Wähle ein JPG- oder PNG-Bild.
Du kannst bis zu 5 Haustiere hinzufügen.
Bitte melde dich erneut an.
Schreibe die Einzelheiten und ein Datum.
Kein Tier ist als vermisst gemeldet.
Markt
Dienste, Aufträge und Dinge zum Verkauf
Dienste
Aufträge
Zu verkaufen
Ich biete einen Dienst an
Ich suche jemanden für einen Auftrag
Ich verkaufe etwas
Anzeige hinzufügen
Meine Anzeigen
Titel
Preis
Kategorie
Design
Programmierung
Texte
Übersetzung
Marketing
Elektronik
Haus und Garten
Kleidung
Kontakt
Gib mindestens einen Kontaktweg an.
Nur angemeldete Mitglieder sehen deine Kontaktdaten.
Melde dich an, um die Kontaktdaten zu sehen.
HTMLCOIN verwahrt keine Zahlungen und prüft keine Anzeigen. Zahle Fremden nichts im Voraus.
Biete nichts Illegales an, keine Waffen, Drogen, Inhalte für Erwachsene oder Geldanlagen.
Hier gibt es noch keine Anzeigen.
Suchen
Du kannst bis zu 10 Anzeigen hinzufügen.
Eine Anzeige schließt nach 60 Tagen von selbst.
Schreibe einen Titel und eine Beschreibung.
Preis nach Absprache
Aufträge und Chats
Wartet auf Antwort
In Arbeit
Als fertig markiert
Abgeschlossen
Abgebrochen
Annehmen
Ablehnen
Als fertig markieren
Abschluss bestätigen
Diesen Auftrag abbrechen
Hier ist noch nichts.
Das kann nicht rückgängig gemacht werden. Fortfahren?
Bestätigen Sie erst, wenn Sie die Arbeit oder den Artikel erhalten haben.
Dieses Mitglied bewerten
Alle können Ihre Bewertung lesen.
Sterne
Kurze Bewertung schreiben
Bewertung senden
Dieser Auftrag ist geschlossen.
Diese Leistung bestellen
Auf diesen Job bewerben
Kauf anfragen
Ihre Nachricht öffnet einen Chat. Das andere Mitglied kann annehmen oder ablehnen.
Bewertungen
Noch keine Bewertungen.
Mitglieder schreiben diese Bewertungen. HTMLCOIN prüft sie nicht.
Sie können Ihre eigene Anzeige nicht bestellen.
Sie haben hier bereits einen offenen Auftrag.
Schreiben Sie eine Nachricht.
Der Auftrag hat sich geändert. Öffnen Sie ihn erneut.
Der Auftrag hat sich geändert.
Auftragshinweise auf Telegram erhalten
Telegram öffnen
Der Hinweis sagt nur, dass es etwas Neues gibt. Er zeigt nie die Nachricht.
Auftragshinweise sind an. Ich schreibe Ihnen, wenn sich ein Auftrag ändert oder eine Nachricht eintrifft. Mit /alerts schalten Sie sie aus.
Auftragshinweise sind aus.
Es gibt Neues in Ihren HTMLCOIN-Aufträgen.
Dieser Link ist abgelaufen. Öffnen Sie „Aufträge und Chats“ und versuchen Sie es erneut.
Auftragshinweise
An dieser Runde teilnehmen
Sie sind in dieser Runde
{0} von 10 Spielern
Das Rad dreht sich bei 10 Spielern oder 10 Minuten nach dem zweiten Spieler.
Runde {0}
Spieler
Platz {0}
Letzte Gewinner
Noch keine Runde beendet.
Glückwunsch!
Sie haben gewonnen!
{0} hat Runde {1} gewonnen.
Kostenlose Runden zum Spaß. Es gibt keine Teilnahmegebühr und keinen Preis. Runden mit HTMLCOIN sind nicht geöffnet.
Alle können Ihre Wallet-Adresse sehen, wenn Sie teilnehmen.
Ergebnis prüfen
Das Ergebnis ist korrekt.
Das Ergebnis stimmt nicht. Bitte melden Sie es dem Support.
So wird der Gewinner bestimmt
Vor Beginn einer Runde legen wir eine geheime Zahl fest und zeigen ihren Fingerabdruck. Der Gewinner ergibt sich aus dieser Zahl und der Spielerliste. So kann Ihr Browser das Ergebnis danach prüfen.
Das Rad dreht sich in {0}
Sie haben die Lucky-Spin-Runde {0} gewonnen!
Das war eine kostenlose Runde, deshalb gibt es keinen Preis.
Nächste Runde
Abstimmung
Machen Sie Vorschläge und stimmen Sie mit Ihrer Wallet ab.
Neuer Vorschlag
Abstimmung läuft
Abstimmung beendet
Vom Team nicht angenommen
Endet am {0}
{0} Wallets haben abgestimmt
Ja
Nein
Enthaltung
Ihre Stimme
Signieren und abstimmen
Wählen Sie eine Antwort.
Ihre Stimme ist gespeichert. Sie können sie bis zum Ende ändern.
Ihre Adresse, Ihr Guthaben und Ihre Stimme sind öffentlich.
Jede Stimme zählt mit dem HTML-Guthaben bei Block {0}.
Guthaben werden gezählt, sobald unser Node diesen Block erreicht.
Eine Wallet zählt höchstens mit {0} HTML. Mindestens {1} Wallets mit HTML müssen abstimmen.
Ergebnis: {0}
Zu wenige Wallets haben abgestimmt.
Die Abstimmung endet unentschieden.
Das Team entscheidet, wie das Ergebnis umgesetzt wird. Die Abstimmung selbst bewegt keine Coins.
Was soll entschieden werden?
Antworten, eine pro Zeile. Leer lassen für Ja, Nein und Enthaltung.
Tage für die Abstimmung
Vorschlag senden
Das Team prüft einen Vorschlag, bevor die Abstimmung beginnt.
Noch keine Vorschläge.
Die Abstimmung über diesen Vorschlag ist geschlossen.
Sie haben bereits 2 wartende Vorschläge.
Wer abgestimmt hat
Verwenden Sie 2 bis 6 verschiedene Antworten.
Alle Stimmen mit Signaturen
Startrampe
Erstellen Sie Ihren eigenen HRC20-Token, nachdem das Team Ihr Projekt geprüft hat.
Neuer Token
Meine Tokens
Name des Tokens
Kürzel
Nachkommastellen
Alle Tokens gehen in Ihre Wallet. Die Menge ist fest: Niemand kann mehr erzeugen, Übertragungen stoppen oder Tokens zurückholen.
Zur Prüfung senden
Kaufen Sie keinen Token nur, weil er hier steht. Tokens können ihren ganzen Wert verlieren.
Noch nicht erstellt
Token erstellt
Wartet auf das Netzwerk
Den Token erstellen
Tokens können erstellt werden, sobald unser Node die Chain fertig kopiert hat.
Teamgebühr
Netzwerkgebühr, höchstens
Sie zahlen
Nicht verbrauchtes Gas kommt nach einigen Blöcken in Ihre Wallet zurück.
Ihre Wallet hat nicht genug HTML.
Sie können bis zu 3 offene Projekte haben.
Verwenden Sie 3 bis 30 englische Buchstaben oder Ziffern für den Namen.
Verwenden Sie 2 bis 8 englische Buchstaben oder Ziffern für das Kürzel.
Dieses Kürzel ist bereits vergeben.
Schreiben Sie die Menge als ganze Zahl.
Der letzte Versuch ist fehlgeschlagen. Es wurde kein Token erstellt, aber die Netzwerkgebühr wurde verbraucht.
Hier gibt es noch keine Tokens.
Quellcode des Vertrags
Ersteller
Das Netzwerk hat dies nicht angenommen. Es wurde kein Token erstellt.
Nach einer Änderung prüft das Team das Projekt erneut.
Bearbeiten
Demnächst
Wir bringen eine Startrampe zu HTMLCOIN. Neue HRC20-Tokens werden hier starten.
Jeder kann einen Token beschreiben: Name, Kürzel, Menge und Zweck.
Das Team prüft jedes Projekt, bevor es erscheint.
Zusammen mit der Startrampe starten wir eine DAO, eine dezentrale autonome Organisation. Die Community entscheidet gemeinsam über HTMLCOIN.
Mitglieder machen Vorschläge zur Zukunft von HTMLCOIN.
Sie stimmen mit Ihrer Wallet ab. Das ist kostenlos, und keine Coins bewegen sich.
Mehr HTML gibt einer Stimme mehr Gewicht, mit einer Grenze pro Wallet.
Jede Stimme ist signiert und öffentlich, also kann jeder das Ergebnis prüfen.
Das Startdatum wird in den Neuigkeiten bekannt gegeben.
Demnächst: Startrampe und DAO von HTMLCOIN
Was im HTMLCOIN Hub fertig ist
Wallet: alte Wallet öffnen oder neue erstellen und HTML- und HRC20-Guthaben sehen.
Markt: Leistungen anbieten, Jobs finden und Artikel verkaufen, mit Aufträgen, privatem Chat und Bewertungen.
Digitale Karte und Haustierprofile mit Link und QR-Code.
Lucky Spin: kostenlose Runden mit anderen Mitgliedern.
Telegram-Bot: der ganze Hub als App, mit Guthaben und Auftragshinweisen.
Hilfebuch, Suche, Whitepaper und Support in 18 Sprachen.
Unser Node kopiert die Chain. Das Senden von Coins öffnet, sobald wir es getestet haben.
Hilfebuch
Hilfe, Seiten, Tokens und Anzeigen durchsuchen
Nichts gefunden. Versuchen Sie ein anderes Wort oder fragen Sie den Support.
Mehr lesen
Gute Nachricht: Die HTMLCOIN-Chain läuft
Andere Nodes liefen weiter. Am 25. Dezember 2026 lag das Netzwerk über Block 4,357,620, und noch immer kommt etwa jede Minute ein neuer Block.
Wir kennen nur wenige aktuelle Nodes. Die Chain braucht mehr unabhängige Nodes, Miner und Staker.
HTML senden
An diese Adresse senden
Betrag in HTML
Alles senden
Prüfen Sie die Angaben
Netzwerkgebühr
Gesendet. Bestätigt wird es mit den nächsten Blöcken.
Transaktionsnummer
Der kleinste Betrag ist 0.01 HTML.
Schreiben Sie den Betrag als Zahl, zum Beispiel 12.5.
Das Netzwerk hat dies nicht angenommen. Es wurden keine Coins gesendet.
Prüfen Sie die Adresse genau. Coins an eine falsche Adresse kommen nicht zurück.
Die Antwort ging verloren. Prüfen Sie Ihr Guthaben, bevor Sie es erneut versuchen.
Ihre Coins bestehen aus vielen kleinen Teilen. Senden Sie einen kleineren Betrag.
Der Rest Ihrer Coins kommt mit dem nächsten Block zurück.
Gelistete Tokens
Alle HRC20-Tokens der Chain
Jeder kann einen Token mit beliebigem Namen erstellen. Vergleichen Sie den Vertrag, bevor Sie ihm trauen.
Nicht geprüft
Wallets, die ihn genutzt haben
Ihren Token listen
Vertrag des Tokens
Listungsgebühr
Das Team prüft den Token zuerst. Die Gebühr zahlen Sie erst danach.
Gebühr zahlen und listen
Gelistet
Wartet auf Ihre Zahlung
Dieser Token wurde auf der Chain nicht gefunden.
Dieser Token ist bereits gelistet.
Nach Name, Kürzel oder Vertrag suchen
Mehr anzeigen
Statistik
Neuester Block: {0}
Staking
Sie können schon heute mit der HTMLCOIN-Desktop-Wallet staken: Lassen Sie sie offen und für das Staking entsperrt. Staking mit dieser Wallet braucht ein Netzwerk-Update, das wir vorbereiten.
Das Listing ist kostenlos. Das Team prüft jeden Token zuerst.
`;var Zt=`Start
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
Je kunt munten ontvangen en bekijken. Versturen is nog niet open. Breng hier nog geen grote bedragen heen.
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
Een privésleutel gebruiken (WIF)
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
Versturen is nog niet open. We testen het eerst.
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
Nog geen nieuws.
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
Wallet koppelen
Druk op de knop, open je wallet en tik op "Aan de bot koppelen". Je sleutels blijven op je apparaat.
Aan de bot koppelen
Gekoppeld. Je kunt terug naar de chat.
Wallet gekoppeld
Deze knop is verlopen. Stuur /login opnieuw.
Er zijn geen HRC20-tokens op dit adres gevonden.
Andere tokens, niet gecontroleerd door het team
Het zoeken naar tokens loopt nog, dus er kunnen er een paar ontbreken.
Koppel je wallet
Saldo van HTML en tokens
Al je HRC20-tokens
Details van één token
Toon het gekoppelde adres
Ontkoppel de wallet
Stuur eerst /login, of een adres dat met H begint.
Kaart
Huisdieren
Log in met je wallet
Je wallet ondertekent een kort bericht als bewijs dat het adres van jou is. Er gaan geen munten weg en er zijn geen kosten.
Inloggen
Uitloggen
Maak of open eerst een wallet.
Digitale kaart
Deel je contactgegevens met één link of QR-code.
Bewaar gezondheidsgegevens en maak een pagina die helpt als een dier zoekraakt.
Iedereen met de link kan deze pagina zien. Zet er alleen op wat je wilt delen.
Foto
Foto verwijderen
Naam
Beroep of functie
Bedrijf
Over mij
Telefoon
E-mail
Website
Stad
Link van de kaart
Gebruik 3 tot 40 kleine letters, cijfers of streepjes.
Deze link is al bezet.
Kleur
Mijn HTMLCOIN-adres tonen
Opslaan
Opgeslagen
Pagina bekijken
Link kopiëren
Wissen
Voorgoed wissen?
Contact opslaan
Bellen
Deze pagina melden
Huisdier toevoegen
Dier
Hond
Kat
Vogel
Konijn
Paard
Ras
Geboortedatum
Mijn telefoonnummer op de dierenpagina tonen
Dit dier is vermist
Vermiste dieren
VERMIST
Heb je dit dier gevonden, neem dan contact op met de eigenaar.
Gezondheidsgegevens
Vaccinatie
Bezoek aan dierenarts
Medicijn
Details
Datum
Volgende datum
Toevoegen
Alleen jij kunt deze gegevens zien.
Deze pagina bestaat niet.
Schrijf een naam.
Deze foto kan niet worden gebruikt. Kies een JPG- of PNG-afbeelding.
Je kunt maximaal 5 huisdieren toevoegen.
Log opnieuw in.
Schrijf de details en een datum.
Er zijn geen dieren als vermist gemeld.
Markt
Diensten, klussen en spullen te koop
Diensten
Klussen
Te koop
Ik bied een dienst aan
Ik zoek iemand voor een klus
Ik verkoop iets
Advertentie toevoegen
Mijn advertenties
Kop
Prijs
Categorie
Ontwerp
Programmeren
Schrijven
Vertalen
Marketing
Elektronica
Huis en tuin
Kleding
Contact
Schrijf minstens één manier om je te bereiken.
Alleen ingelogde leden zien je contactgegevens.
Log in om de contactgegevens te zien.
HTMLCOIN bewaart geen betalingen en controleert geen advertenties. Betaal een onbekende nooit vooraf.
Plaats niets illegaals, geen wapens, drugs, inhoud voor volwassenen of beleggingsaanbiedingen.
Hier staan nog geen advertenties.
Zoeken
Je kunt maximaal 10 advertenties toevoegen.
Een advertentie sluit vanzelf na 60 dagen.
Schrijf een kop en een beschrijving.
Prijs in overleg
Bestellingen en chats
Wacht op antwoord
Bezig
Gemarkeerd als klaar
Voltooid
Geannuleerd
Accepteren
Weigeren
Markeren als klaar
Bevestigen dat het voltooid is
Deze bestelling annuleren
Hier is nog niets.
Dit kan niet ongedaan worden gemaakt. Doorgaan?
Bevestig pas nadat je het werk of het artikel hebt ontvangen.
Beoordeel dit lid
Iedereen kan je beoordeling lezen.
Sterren
Schrijf een korte beoordeling
Beoordeling versturen
Deze bestelling is gesloten.
Deze dienst bestellen
Solliciteren op deze klus
Vragen om te kopen
Je bericht opent een chat. Het andere lid kan accepteren of weigeren.
Beoordelingen
Nog geen beoordelingen.
Leden schrijven deze beoordelingen. HTMLCOIN controleert ze niet.
Je kunt je eigen advertentie niet bestellen.
Je hebt hier al een open bestelling.
Schrijf een bericht.
De bestelling is gewijzigd. Open haar opnieuw.
De bestelling is gewijzigd.
Bestelmeldingen op Telegram ontvangen
Telegram openen
De melding zegt alleen dat er iets nieuws is. Het bericht zelf staat er nooit in.
Bestelmeldingen staan aan. Ik schrijf je als een bestelling verandert of er een bericht komt. Stuur /alerts om ze uit te zetten.
Bestelmeldingen staan uit.
Er is nieuws in je HTMLCOIN-bestellingen.
Deze link is verlopen. Open "Bestellingen en chats" en probeer het opnieuw.
Bestelmeldingen
Doe mee aan deze ronde
Je zit in deze ronde
{0} van 10 spelers
Het rad draait bij 10 spelers, of 10 minuten na de tweede speler.
Ronde {0}
Spelers
Plek {0}
Laatste winnaars
Er is nog geen ronde klaar.
Gefeliciteerd!
Je hebt gewonnen!
{0} won ronde {1}.
Gratis rondes voor de lol. Er is geen inleg en geen prijs. Rondes met HTMLCOIN zijn niet open.
Iedereen kan je walletadres zien als je meedoet.
Controleer de uitslag
De uitslag klopt.
De uitslag klopt niet. Meld dit bij support.
Hoe de winnaar wordt gekozen
Voordat een ronde opent, leggen we een geheim getal vast en tonen we de vingerafdruk ervan. De winnaar volgt uit dat getal en de lijst met spelers, dus je browser kan de uitslag daarna controleren.
Het rad draait over {0}
Je hebt Lucky Spin-ronde {0} gewonnen!
Dit was een gratis ronde, dus er is geen prijs.
Volgende ronde
Stemmen
Doe voorstellen en stem met je wallet.
Nieuw voorstel
Open voor stemmen
De stemming is afgelopen
Niet geaccepteerd door het team
Eindigt op {0}
{0} wallets hebben gestemd
Ja
Nee
Onthouding
Jouw stem
Ondertekenen en stemmen
Kies één antwoord.
Je stem is opgeslagen. Je kunt hem tot het einde wijzigen.
Je adres, saldo en stem zijn openbaar.
Elke stem telt met het HTML-saldo bij blok {0}.
Saldi worden geteld zodra onze node dit blok bereikt.
Eén wallet telt voor hoogstens {0} HTML. Minstens {1} wallets met HTML moeten stemmen.
Uitslag: {0}
Te weinig wallets hebben gestemd.
De stemming is gelijk geëindigd.
Het team beslist hoe de uitslag wordt uitgevoerd. De stemming zelf verplaatst geen munten.
Wat moet er worden besloten?
Keuzes, één per regel. Laat leeg voor Ja, Nee en Onthouding.
Dagen om te stemmen
Voorstel versturen
Het team bekijkt een voorstel voordat de stemming opent.
Nog geen voorstellen.
De stemming over dit voorstel is gesloten.
Je hebt al 2 voorstellen in de wacht.
Wie heeft gestemd
Gebruik 2 tot 6 verschillende keuzes.
Alle stemmen met handtekeningen
Lanceerplatform
Maak je eigen HRC20-token nadat het team je project heeft bekeken.
Nieuwe token
Mijn tokens
Naam van de token
Symbool
Decimalen
Alle tokens gaan naar je wallet. Het aantal staat vast: niemand kan er meer maken, overdrachten stoppen of tokens terughalen.
Versturen ter controle
Koop een token niet alleen omdat hij hier staat. Tokens kunnen al hun waarde verliezen.
Nog niet gemaakt
Token gemaakt
Wacht op het netwerk
De token maken
Tokens maken kan zodra onze node de chain helemaal heeft gekopieerd.
Teamkosten
Netwerkkosten, hoogstens
Je betaalt
Ongebruikt gas komt na een aantal blokken terug in je wallet.
Je wallet heeft niet genoeg HTML.
Je kunt hoogstens 3 open projecten hebben.
Gebruik 3 tot 30 Engelse letters of cijfers voor de naam.
Gebruik 2 tot 8 Engelse letters of cijfers voor het symbool.
Dit symbool is al in gebruik.
Schrijf het aantal als een geheel getal.
De laatste poging is mislukt. Er is geen token gemaakt, maar de netwerkkosten zijn wel gebruikt.
Hier staan nog geen tokens.
Broncode van het contract
Maker
Het netwerk accepteerde dit niet. Er is geen token gemaakt.
Na een wijziging bekijkt het team het project opnieuw.
Bewerken
Binnenkort
We brengen een lanceerplatform naar HTMLCOIN. Nieuwe HRC20-tokens beginnen hier.
Iedereen kan een token beschrijven: naam, symbool, aantal en doel.
Het team bekijkt elk project voordat het verschijnt.
Samen met het lanceerplatform starten we een DAO, een gedecentraliseerde autonome organisatie. De community beslist samen over HTMLCOIN.
Leden doen voorstellen over de toekomst van HTMLCOIN.
Je stemt met je wallet. Het is gratis en er bewegen geen munten.
Meer HTML geeft een stem meer gewicht, met een grens per wallet.
Elke stem is ondertekend en openbaar, dus iedereen kan de uitslag controleren.
De openingsdatum wordt in het nieuws bekendgemaakt.
Binnenkort: het lanceerplatform en de DAO van HTMLCOIN
Wat klaar is in de HTMLCOIN Hub
Wallet: open je oude of maak een nieuwe, en bekijk je HTML- en HRC20-saldi.
Markt: bied diensten aan, vind werk en verkoop spullen, met bestellingen, privéchat en beoordelingen.
Digitale kaart en dierenprofielen met link en QR-code.
Lucky Spin: gratis rondes met andere leden.
Telegram-bot: de hele hub als app, met saldi en bestelmeldingen.
Een hulpboek, zoeken op de site, een whitepaper en support, in 18 talen.
Onze node kopieert de chain. Munten versturen kan nadat we het hebben getest.
Hulpboek
Zoek in hulp, pagina's, tokens en advertenties
Niets gevonden. Probeer een ander woord of vraag support.
Lees meer
Goed nieuws: de HTMLCOIN-chain draait
Andere nodes werkten door. Op 25 december 2026 was het netwerk voorbij blok 4,357,620, en er komt nog steeds ongeveer elke minuut een nieuw blok.
We kennen maar enkele nodes die bij zijn. De chain heeft meer onafhankelijke nodes, miners en stakers nodig.
HTML versturen
Naar dit adres versturen
Bedrag in HTML
Alles versturen
Controleer de gegevens
Netwerkkosten
Verstuurd. Het wordt bevestigd met de volgende blokken.
Transactienummer
Het kleinste bedrag is 0.01 HTML.
Schrijf het bedrag als getal, bijvoorbeeld 12.5.
Het netwerk accepteerde dit niet. Er zijn geen munten verstuurd.
Controleer het adres goed. Munten naar een verkeerd adres komen niet terug.
Het antwoord ging verloren. Bekijk je saldo voordat je het opnieuw probeert.
Je munten bestaan uit veel kleine delen. Verstuur een kleiner bedrag.
De rest van je munten komt terug met het volgende blok.
Genoteerde tokens
Alle HRC20-tokens op de chain
Iedereen kan een token met elke naam maken. Vergelijk het contract voordat je het vertrouwt.
Niet gecontroleerd
Wallets die hem gebruikten
Noteer je token
Contract van de token
Noteringskosten
Het team bekijkt de token eerst. Je betaalt de kosten pas daarna.
Betaal de kosten en noteer hem
Genoteerd
Wacht op je betaling
Deze token is niet op de chain gevonden.
Deze token is al genoteerd.
Zoek op naam, symbool of contract
Meer tonen
Statistieken
Nieuwste blok: {0}
Staken
Je kunt vandaag al staken met de HTMLCOIN-desktopwallet: houd hem open en ontgrendeld voor staken. Staken vanuit deze wallet vraagt een netwerkupdate, die we voorbereiden.
Noteren is gratis. Het team bekijkt elke token eerst.
`;var $t=`Главная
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
Вы можете получать и видеть монеты. Отправка ещё не открыта. Пока не переводите сюда крупные суммы.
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
Использовать приватный ключ (WIF)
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
Отправка ещё не открыта. Сначала мы её тестируем.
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
Новостей пока нет.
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
Подключить кошелёк
Нажмите кнопку, откройте кошелёк и выберите «Подключить к боту». Ключи остаются на вашем устройстве.
Подключить к боту
Подключено. Можно вернуться в чат.
Кошелёк подключён
Срок действия кнопки истёк. Отправьте /login ещё раз.
На этом адресе токены HRC20 не найдены.
Другие токены, не проверенные командой
Поиск токенов ещё идёт, некоторые могут отсутствовать.
Подключить кошелёк к боту
Баланс HTML и токенов
Все ваши токены HRC20
Сведения об одном токене
Показать подключённый адрес
Отключить кошелёк
Сначала отправьте /login или адрес на букву H.
Визитка
Питомцы
Войдите через кошелёк
Кошелёк подписывает короткое сообщение, подтверждая, что адрес ваш. Монеты не перемещаются, комиссии нет.
Войти
Выйти
Сначала создайте или откройте кошелёк.
Цифровая визитка
Делитесь контактами по одной ссылке или QR-коду.
Ведите записи о здоровье и создайте страницу, которая поможет, если питомец потеряется.
Эту страницу увидит любой, у кого есть ссылка. Указывайте только то, чем хотите поделиться.
Фото
Удалить фото
Имя
Профессия или должность
Компания
О себе
Телефон
Эл. почта
Сайт
Город
Ссылка визитки
От 3 до 40 строчных латинских букв, цифр или дефисов.
Эта ссылка уже занята.
Цвет
Показывать мой адрес HTMLCOIN
Сохранить
Сохранено
Открыть страницу
Копировать ссылку
Удалить навсегда
Удалить без возможности вернуть?
Сохранить контакт
Позвонить
Пожаловаться на страницу
Добавить питомца
Животное
Собака
Кошка
Птица
Кролик
Лошадь
Порода
Дата рождения
Показывать мой телефон на странице питомца
Питомец потерялся
Потерянные питомцы
ПОТЕРЯЛСЯ
Если вы нашли этого питомца, свяжитесь с владельцем.
Записи о здоровье
Прививка
Визит к ветеринару
Лекарство
Описание
Дата
Следующая дата
Добавить
Эти записи видите только вы.
Такой страницы нет.
Напишите имя.
Это фото не подходит. Выберите изображение JPG или PNG.
Можно добавить до 5 питомцев.
Войдите ещё раз.
Напишите описание и дату.
Потерянных питомцев не отмечено.
Рынок
Услуги, задания и товары
Услуги
Задания
Продажа
Предлагаю услугу
Ищу исполнителя
Продаю вещь
Добавить объявление
Мои объявления
Заголовок
Цена
Категория
Дизайн
Программирование
Тексты
Перевод
Маркетинг
Электроника
Дом и сад
Одежда
Контакты
Укажите хотя бы один способ связи.
Ваши контакты видят только вошедшие участники.
Войдите, чтобы увидеть контакты.
HTMLCOIN не хранит платежи и не проверяет объявления. Не платите незнакомцам заранее.
Нельзя размещать незаконное, оружие, наркотики, материалы для взрослых и инвестиционные предложения.
Объявлений пока нет.
Поиск
Можно добавить до 10 объявлений.
Объявление закрывается само через 60 дней.
Напишите заголовок и описание.
Цена по договорённости
Заказы и чаты
Ожидает ответа
В работе
Отмечено как готовое
Завершено
Отменено
Принять
Отклонить
Отметить как готовое
Подтвердить завершение
Отменить этот заказ
Здесь пока ничего нет.
Это нельзя отменить. Продолжить?
Подтверждайте только после получения работы или товара.
Оценить этого участника
Ваш отзыв увидят все.
Звёзды
Напишите короткий отзыв
Отправить отзыв
Этот заказ закрыт.
Заказать эту услугу
Откликнуться на эту работу
Запросить покупку
Ваше сообщение откроет чат. Другой участник может принять или отклонить.
Отзывы
Отзывов пока нет.
Эти отзывы пишут участники. HTMLCOIN их не проверяет.
Нельзя заказать собственное объявление.
У вас уже есть открытый заказ здесь.
Напишите сообщение.
Заказ изменился. Откройте его снова.
Заказ изменился.
Получать уведомления о заказах в Telegram
Открыть Telegram
Уведомление лишь сообщает, что есть новости. Текст сообщения в нём не показывается.
Уведомления о заказах включены. Я напишу, когда заказ изменится или придёт сообщение. Отправьте /alerts, чтобы их выключить.
Уведомления о заказах выключены.
Есть новости в ваших заказах HTMLCOIN.
Срок действия ссылки истёк. Откройте «Заказы и чаты» и попробуйте снова.
Уведомления о заказах
Войти в этот раунд
Вы в этом раунде
{0} из 10 игроков
Колесо крутится, когда набралось 10 игроков, или через 10 минут после второго.
Раунд {0}
Игроки
Место {0}
Последние победители
Ни один раунд ещё не завершён.
Поздравляем!
Вы выиграли!
{0} выиграл раунд {1}.
Бесплатные раунды для удовольствия. Нет ни взноса, ни приза. Раунды с HTMLCOIN не открыты.
Когда вы входите в раунд, адрес вашего кошелька видят все.
Проверить результат
Результат верный.
Результат не совпадает. Сообщите в поддержку.
Как выбирается победитель
До начала раунда мы фиксируем секретное число и показываем его отпечаток. Победитель определяется этим числом и списком игроков, поэтому ваш браузер может потом проверить результат.
Колесо закрутится через {0}
Вы выиграли раунд {0} в Lucky Spin!
Это был бесплатный раунд, поэтому приза нет.
Следующий раунд
Голосование
Вносите предложения и голосуйте своим кошельком.
Новое предложение
Идёт голосование
Голосование завершено
Не принято командой
Завершится {0}
Проголосовало кошельков: {0}
Да
Нет
Воздержаться
Ваш голос
Подписать и проголосовать
Выберите один ответ.
Ваш голос сохранён. Его можно изменить до окончания.
Ваш адрес, баланс и голос видны всем.
Вес каждого голоса равен балансу HTML на блоке {0}.
Балансы будут учтены, когда наш узел дойдёт до этого блока.
Один кошелёк учитывается не более чем на {0} HTML. Должно проголосовать не менее {1} кошельков с HTML.
Результат: {0}
Проголосовало слишком мало кошельков.
Голоса разделились поровну.
Как исполнить результат, решает команда. Само голосование не перемещает монеты.
Что нужно решить?
Варианты, по одному в строке. Оставьте пустым для «Да», «Нет» и «Воздержаться».
Дней на голосование
Отправить предложение
Команда проверяет предложение до начала голосования.
Предложений пока нет.
Голосование по этому предложению закрыто.
У вас уже есть 2 предложения на рассмотрении.
Кто голосовал
Укажите от 2 до 6 разных вариантов.
Все голоса с подписями
Лаунчпад
Создайте свой токен HRC20 после того, как команда проверит ваш проект.
Новый токен
Мои токены
Название токена
Символ
Знаков после запятой
Все токены поступят на ваш кошелёк. Количество постоянно: никто не сможет выпустить новые, остановить переводы или забрать токены.
Отправить на проверку
Не покупайте токен только потому, что он есть в этом списке. Токены могут полностью обесцениться.
Ещё не создан
Токен создан
Ожидает сеть
Создать токен
Создание токенов откроется, когда наш узел закончит копировать сеть.
Комиссия команды
Комиссия сети, не более
Вы платите
Неиспользованный газ вернётся на ваш кошелёк через несколько блоков.
На вашем кошельке недостаточно HTML.
Можно иметь не более 3 открытых проектов.
Для названия используйте от 3 до 30 английских букв или цифр.
Для символа используйте от 2 до 8 английских букв или цифр.
Этот символ уже занят.
Напишите количество целым числом.
Последняя попытка не удалась. Токен не создан, но комиссия сети потрачена.
Токенов пока нет.
Исходный код контракта
Создатель
Сеть не приняла это. Токен не создан.
После изменения команда проверяет проект заново.
Изменить
Скоро
Мы готовим лаунчпад для HTMLCOIN. Новые токены HRC20 будут стартовать здесь.
Любой может описать токен: название, символ, количество и назначение.
Команда проверяет каждый проект до его появления.
Вместе с лаунчпадом мы запустим DAO, децентрализованную автономную организацию. Сообщество будет вместе решать судьбу HTMLCOIN.
Участники вносят предложения о будущем HTMLCOIN.
Вы голосуете своим кошельком. Это бесплатно, монеты не перемещаются.
Чем больше HTML, тем весомее голос, но для каждого кошелька есть предел.
Каждый голос подписан и открыт, поэтому любой может проверить результат.
Дату открытия объявим в новостях.
Скоро: лаунчпад и DAO HTMLCOIN
Что уже готово в HTMLCOIN Hub
Кошелёк: откройте старый или создайте новый и смотрите балансы HTML и HRC20.
Рынок: предлагайте услуги, ищите работу и продавайте вещи, с заказами, личным чатом и отзывами.
Цифровая визитка и профили питомцев со ссылкой и QR-кодом.
Lucky Spin: бесплатные раунды с другими участниками.
Telegram-бот: весь хаб как приложение, с балансами и уведомлениями о заказах.
Книга помощи, поиск по сайту, белая книга и поддержка на 18 языках.
Наш узел копирует сеть. Отправка монет откроется, когда мы её проверим.
Книга помощи
Искать в помощи, страницах, токенах и объявлениях
Ничего не найдено. Попробуйте другое слово или спросите поддержку.
Подробнее
Хорошая новость: сеть HTMLCOIN работает
Другие узлы продолжали работать. 25 декабря 2026 года сеть прошла блок 4,357,620, и новый блок по-прежнему появляется примерно раз в минуту.
Мы знаем лишь несколько актуальных узлов. Сети нужно больше независимых узлов, майнеров и стейкеров.
Отправить HTML
Отправить на этот адрес
Сумма в HTML
Отправить всё
Проверьте данные
Комиссия сети
Отправлено. Подтвердится, когда придут следующие блоки.
Номер транзакции
Наименьшая сумма: 0.01 HTML.
Напишите сумму числом, например 12.5.
Сеть не приняла это. Монеты не отправлены.
Внимательно проверьте адрес. Монеты, ушедшие на неверный адрес, не вернуть.
Ответ потерян. Проверьте баланс, прежде чем пробовать снова.
Ваши монеты состоят из множества мелких частей. Отправьте меньшую сумму.
Остаток монет вернётся со следующим блоком.
Токены в списке
Все токены HRC20 в сети
Любой может создать токен с любым названием. Сверьте контракт, прежде чем доверять.
Не проверен
Кошельки, которые его использовали
Добавить свой токен
Контракт токена
Плата за листинг
Сначала команда проверяет токен. Платите вы только после этого.
Оплатить и добавить
В списке
Ожидает вашей оплаты
Этот токен не найден в сети.
Этот токен уже в списке.
Искать по названию, символу или контракту
Показать ещё
Статистика
Последний блок: {0}
Стейкинг
Стейкинг уже доступен в настольном кошельке HTMLCOIN: держите его открытым и разблокированным для стейкинга. Для стейкинга из этого кошелька нужно обновление сети, мы его готовим.
Листинг бесплатный. Сначала команда проверяет каждый токен.
`;var Xt=`Ana sayfa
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
Coin alabilir ve görebilirsiniz. Gönderim henüz açık değil. Şimdilik buraya büyük tutarlar taşımayın.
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
Özel anahtar kullan (WIF)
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
Gönderim henüz açık değil. Önce test ediyoruz.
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
Henüz haber yok.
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
Cüzdanı bağla
Düğmeye bas, cüzdanını aç ve "Bota bağla"ya dokun. Anahtarların cihazında kalır.
Bota bağla
Bağlandı. Sohbete dönebilirsin.
Cüzdan bağlandı
Bu düğmenin süresi doldu. Yeniden /login gönder.
Bu adreste HRC20 token bulunamadı.
Ekibin kontrol etmediği diğer tokenlar
Token araması sürüyor, bazıları eksik olabilir.
Cüzdanını bağla
HTML ve token bakiyeleri
Tüm HRC20 tokenların
Bir tokenın ayrıntıları
Bağlı adresi göster
Cüzdanın bağlantısını kes
Önce /login gönder veya H ile başlayan bir adres gönder.
Kart
Evcil hayvanlar
Cüzdanınla giriş yap
Cüzdanın, adresin sana ait olduğunu göstermek için kısa bir mesaj imzalar. Coin hareket etmez ve ücret alınmaz.
Giriş yap
Çıkış yap
Önce bir cüzdan oluştur veya aç.
Dijital kart
İletişim bilgilerini tek bağlantı veya QR kodla paylaş.
Sağlık kayıtlarını tut ve hayvan kaybolursa işe yarayacak bir sayfa oluştur.
Bağlantıya sahip olan herkes bu sayfayı görebilir. Yalnızca paylaşmak istediğini ekle.
Fotoğraf
Fotoğrafı kaldır
Ad
Meslek veya unvan
Şirket
Hakkında
Telefon
E-posta
Web sitesi
Şehir
Kart bağlantısı
3 ile 40 arası küçük harf, rakam veya tire kullan.
Bu bağlantı zaten alınmış.
Renk
HTMLCOIN adresimi göster
Kaydet
Kaydedildi
Sayfayı gör
Bağlantıyı kopyala
Sil
Tamamen silinsin mi?
Kişiyi kaydet
Ara
Bu sayfayı bildir
Hayvan ekle
Hayvan
Köpek
Kedi
Kuş
Tavşan
At
Cins
Doğum tarihi
Hayvanın sayfasında telefonumu göster
Bu hayvan kayıp
Kayıp hayvanlar
KAYIP
Bu hayvanı bulduysan sahibiyle iletişime geç.
Sağlık kayıtları
Aşı
Veteriner ziyareti
İlaç
Ayrıntılar
Tarih
Sonraki tarih
Ekle
Bu kayıtları yalnızca sen görebilirsin.
Bu sayfa yok.
Bir ad yaz.
Bu fotoğraf kullanılamaz. JPG veya PNG seç.
En fazla 5 hayvan ekleyebilirsin.
Yeniden giriş yap.
Ayrıntıları ve bir tarih yaz.
Kayıp olarak işaretlenmiş hayvan yok.
Pazar
Hizmetler, işler ve satılık eşyalar
Hizmetler
İşler
Satılık
Hizmet veriyorum
Bir iş için birini arıyorum
Bir şey satıyorum
İlan ekle
İlanlarım
İlan başlığı
Fiyat
Kategori
Tasarım
Programlama
Yazarlık
Çeviri
Pazarlama
Elektronik
Ev ve bahçe
Giyim
İletişim
Sana ulaşmak için en az bir yol yaz.
İletişim bilgilerini yalnızca giriş yapmış üyeler görür.
İletişim bilgilerini görmek için giriş yap.
HTMLCOIN ödeme tutmaz ve ilanları denetlemez. Tanımadığın birine önceden ödeme yapma.
Yasa dışı şey, silah, uyuşturucu, yetişkin içeriği veya yatırım teklifi koyma.
Burada henüz ilan yok.
Ara ve bul
En fazla 10 ilan ekleyebilirsin.
İlan 60 gün sonra kendiliğinden kapanır.
Bir başlık ve açıklama yaz.
Fiyat konuşulur
Siparişler ve sohbetler
Yanıt bekleniyor
Devam ediyor
Bitti olarak işaretlendi
Tamamlandı
İptal edildi
Kabul et
Reddet
Bitti olarak işaretle
Tamamlandığını onayla
Bu siparişi iptal et
Burada henüz bir şey yok.
Bu işlem geri alınamaz. Devam edilsin mi?
Yalnızca işi veya ürünü aldıktan sonra onaylayın.
Bu üyeyi puanla
Yorumunuzu herkes okuyabilir.
Yıldızlar
Kısa bir yorum yazın
Yorumu gönder
Bu sipariş kapalı.
Bu hizmeti sipariş et
Bu işe başvur
Satın almak için sor
Mesajınız bir sohbet açar. Diğer üye kabul edebilir veya reddedebilir.
Yorumlar
Henüz yorum yok.
Bu yorumları üyeler yazar. HTMLCOIN bunları kontrol etmez.
Kendi ilanınızı sipariş edemezsiniz.
Burada zaten açık bir siparişiniz var.
Bir mesaj yazın.
Sipariş değişti. Yeniden açın.
Sipariş değişti.
Sipariş bildirimlerini Telegram'da al
Telegram'ı aç
Bildirim yalnızca bir yenilik olduğunu söyler. Mesajı asla göstermez.
Sipariş bildirimleri açık. Bir sipariş değiştiğinde veya mesaj geldiğinde size yazacağım. Kapatmak için /alerts gönderin.
Sipariş bildirimleri kapalı.
HTMLCOIN siparişlerinizde yenilik var.
Bu bağlantının süresi doldu. "Siparişler ve sohbetler" bölümünü açıp yeniden deneyin.
Sipariş bildirimleri
Bu tura katıl
Bu turdasınız
10 oyuncudan {0} kişi
Çark 10 oyuncu olunca veya ikinci oyuncudan 10 dakika sonra döner.
Tur {0}
Oyuncular
Yer {0}
Son kazananlar
Henüz biten tur yok.
Tebrikler!
Kazandınız!
{0}, {1}. turu kazandı.
Eğlence için ücretsiz turlar. Katılım ücreti de ödül de yok. HTMLCOIN ile turlar açık değil.
Katıldığınızda cüzdan adresinizi herkes görebilir.
Sonucu kontrol et
Sonuç doğru.
Sonuç uyuşmuyor. Lütfen desteğe bildirin.
Kazanan nasıl seçilir
Tur açılmadan önce gizli bir sayıyı kilitler ve parmak izini gösteririz. Kazanan bu sayıdan ve oyuncu listesinden çıkar, böylece tarayıcınız sonucu sonradan kontrol edebilir.
Çark {0} sonra dönecek
Lucky Spin {0}. turunu kazandınız!
Bu ücretsiz bir turdu, bu yüzden ödül yok.
Sonraki tur
Oylama
Öneri yapın ve cüzdanınızla oy verin.
Yeni öneri
Oylamaya açık
Oylama sona erdi
Ekip kabul etmedi
Bitiş: {0}
{0} cüzdan oy verdi
Evet
Hayır
Çekimser
Oyunuz
İmzala ve oy ver
Bir yanıt seçin.
Oyunuz kaydedildi. Bitişe kadar değiştirebilirsiniz.
Adresiniz, bakiyeniz ve oyunuz herkese açıktır.
Her oy, {0}. bloktaki HTML bakiyesiyle sayılır.
Bakiyeler, düğümümüz bu bloğa ulaştığında sayılır.
Bir cüzdan en fazla {0} HTML olarak sayılır. HTML içeren en az {1} cüzdan oy vermelidir.
Sonuç: {0}
Yeterli sayıda cüzdan oy vermedi.
Oylama berabere bitti.
Sonucun nasıl uygulanacağına ekip karar verir. Oylamanın kendisi coin taşımaz.
Neye karar verilmeli?
Seçenekler, her satırda bir tane. Evet, Hayır ve Çekimser için boş bırakın.
Oylama günü sayısı
Öneriyi gönder
Oylama açılmadan önce ekip öneriyi inceler.
Henüz öneri yok.
Bu önerinin oylaması kapalı.
Zaten bekleyen 2 öneriniz var.
Kimler oy verdi
2 ile 6 arasında farklı seçenek yazın.
İmzalarıyla birlikte tüm oylar
Lansman
Ekip projenizi inceledikten sonra kendi HRC20 tokeninizi oluşturun.
Yeni token
Tokenlerim
Token adı
Sembol
Ondalık basamak
Tüm tokenler cüzdanınıza gider. Arz sabittir: kimse yenisini üretemez, transferleri durduramaz veya tokenleri geri alamaz.
İncelemeye gönder
Bir tokeni yalnızca burada listelendiği için satın almayın. Tokenler tüm değerini kaybedebilir.
Henüz oluşturulmadı
Token oluşturuldu
Ağ bekleniyor
Tokeni oluştur
Token oluşturma, düğümümüz zinciri kopyalamayı bitirince açılır.
Ekip ücreti
Ağ ücreti, en fazla
Ödeyeceğiniz
Kullanılmayan gaz birkaç blok sonra cüzdanınıza döner.
Cüzdanınızda yeterli HTML yok.
En fazla 3 açık projeniz olabilir.
Ad için 3 ile 30 arasında İngilizce harf veya rakam kullanın.
Sembol için 2 ile 8 arasında İngilizce harf veya rakam kullanın.
Bu sembol zaten kullanılıyor.
Arzı tam sayı olarak yazın.
Son deneme başarısız oldu. Token oluşturulmadı, ancak ağ ücreti harcandı.
Burada henüz token yok.
Sözleşme kaynak kodu
Oluşturan
Ağ bunu kabul etmedi. Token oluşturulmadı.
Bir değişiklikten sonra ekip projeyi yeniden inceler.
Düzenle
Yakında
HTMLCOIN'e bir lansman platformu getiriyoruz. Yeni HRC20 tokenler burada başlayacak.
Herkes bir tokeni tanımlayabilir: adı, sembolü, arzı ve amacı.
Ekip, yayınlanmadan önce her projeyi inceler.
Lansman platformuyla birlikte bir DAO, yani merkeziyetsiz özerk organizasyon başlatacağız. HTMLCOIN hakkında topluluk birlikte karar verecek.
Üyeler HTMLCOIN'in geleceği için öneriler yapar.
Cüzdanınızla oy verirsiniz. Ücretsizdir ve hiçbir coin hareket etmez.
Daha çok HTML oya daha çok ağırlık verir, her cüzdan için bir sınır vardır.
Her oy imzalı ve herkese açıktır, böylece sonucu herkes kontrol edebilir.
Açılış tarihi haberlerde duyurulacak.
Yakında: HTMLCOIN lansman platformu ve DAO
HTMLCOIN Hub'da neler hazır
Cüzdan: eskisini açın veya yenisini oluşturun, HTML ve HRC20 bakiyelerinizi görün.
Pazar: hizmet sunun, iş bulun ve ürün satın; sipariş, özel sohbet ve yorumlarla.
Bağlantı ve QR kodlu dijital kart ve evcil hayvan profilleri.
Lucky Spin: diğer üyelerle ücretsiz turlar.
Telegram botu: tüm hub bir uygulama gibi, bakiyeler ve sipariş bildirimleriyle.
18 dilde yardım kitabı, site araması, teknik belge ve destek.
Düğümümüz zinciri kopyalıyor. Coin gönderimi, biz test ettikten sonra açılır.
Yardım kitabı
Yardım, sayfa, token ve ilanlarda ara
Hiçbir şey bulunamadı. Başka bir kelime deneyin veya desteğe sorun.
Devamını oku
İyi haber: HTMLCOIN zinciri çalışıyor
Diğer düğümler çalışmaya devam etti. 25 Aralık 2026'da ağ 4,357,620. bloğu geçti ve hâlâ yaklaşık her dakika yeni bir blok geliyor.
Güncel olan yalnızca birkaç düğüm biliyoruz. Zincirin daha çok bağımsız düğüme, madenciye ve stakera ihtiyacı var.
HTML gönder
Bu adrese gönder
HTML tutarı
Hepsini gönder
Ayrıntıları kontrol edin
Ağ ücreti
Gönderildi. Sonraki bloklar gelince onaylanır.
İşlem numarası
En küçük tutar 0.01 HTML'dir.
Tutarı sayı olarak yazın, örneğin 12.5.
Ağ bunu kabul etmedi. Hiç coin gönderilmedi.
Adresi dikkatle kontrol edin. Yanlış adrese giden coinler geri gelmez.
Yanıt kayboldu. Yeniden denemeden önce bakiyenize bakın.
Coinleriniz çok sayıda küçük parçada. Daha küçük bir tutar gönderin.
Kalan coinleriniz sonraki blokla geri gelir.
Listelenen tokenler
Zincirdeki tüm HRC20 tokenler
Herkes herhangi bir adla token oluşturabilir. Güvenmeden önce sözleşmeyi karşılaştırın.
Kontrol edilmedi
Onu kullanan cüzdanlar
Tokeninizi listeleyin
Token sözleşmesi
Listeleme ücreti
Önce ekip tokeni inceler. Ücreti yalnızca bundan sonra ödersiniz.
Ücreti öde ve listele
Listelendi
Ödemeniz bekleniyor
Bu token zincirde bulunamadı.
Bu token zaten listede.
Ad, sembol veya sözleşmeyle ara
Daha fazla göster
İstatistikler
En yeni blok: {0}
Staking
HTMLCOIN masaüstü cüzdanıyla bugün stake edebilirsiniz: cüzdanı açık ve staking için kilitsiz tutun. Bu cüzdandan staking için hazırladığımız bir ağ güncellemesi gerekir.
Listeleme ücretsizdir. Ekip önce her tokeni inceler.
`;var Qt=`Beranda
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
Anda dapat menerima dan melihat koin. Pengiriman belum dibuka. Jangan pindahkan jumlah besar ke sini dulu.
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
Gunakan kunci pribadi (WIF)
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
Pengiriman belum dibuka. Kami mengujinya dulu.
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
Belum ada berita.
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
Hubungkan dompet
Tekan tombolnya, buka dompet Anda, lalu ketuk "Hubungkan ke bot". Kunci tetap di perangkat Anda.
Hubungkan ke bot
Terhubung. Anda bisa kembali ke obrolan.
Dompet terhubung
Tombol ini sudah kedaluwarsa. Kirim /login lagi.
Tidak ada token HRC20 di alamat ini.
Token lain, belum diperiksa tim
Pencarian token masih berjalan, jadi mungkin ada yang belum muncul.
Hubungkan dompet Anda
Saldo HTML dan token
Semua token HRC20 Anda
Rincian satu token
Tampilkan alamat yang terhubung
Putuskan dompet
Kirim /login dulu, atau kirim alamat yang diawali H.
Kartu
Peliharaan
Masuk dengan dompet Anda
Dompet Anda menandatangani pesan singkat untuk membuktikan alamat itu milik Anda. Tidak ada koin berpindah dan tidak ada biaya.
Masuk
Keluar
Buat atau buka dompet dulu.
Kartu digital
Bagikan kontak Anda dengan satu tautan atau kode QR.
Simpan catatan kesehatan dan buat halaman yang membantu jika hewan hilang.
Siapa pun yang punya tautan bisa melihat halaman ini. Isi hanya yang ingin Anda bagikan.
Foto
Hapus foto
Nama
Pekerjaan atau jabatan
Perusahaan
Tentang
Telepon
Email
Situs web
Kota
Tautan kartu
Gunakan 3 sampai 40 huruf kecil, angka, atau tanda hubung.
Tautan ini sudah dipakai.
Warna
Tampilkan alamat HTMLCOIN saya
Simpan
Tersimpan
Lihat halaman
Salin tautan
Hapus permanen
Hapus untuk selamanya?
Simpan kontak
Telepon sekarang
Laporkan halaman ini
Tambah peliharaan
Hewan
Anjing
Kucing
Burung
Kelinci
Kuda
Ras
Tanggal lahir
Tampilkan nomor telepon saya di halaman hewan
Hewan ini hilang
Hewan hilang
HILANG
Jika Anda menemukan hewan ini, hubungi pemiliknya.
Catatan kesehatan
Vaksinasi
Kunjungan dokter hewan
Obat
Rincian
Tanggal
Tanggal berikutnya
Tambah
Hanya Anda yang bisa melihat catatan ini.
Halaman ini tidak ada.
Tulis nama.
Foto ini tidak bisa dipakai. Pilih gambar JPG atau PNG.
Anda bisa menambah hingga 5 hewan.
Silakan masuk lagi.
Tulis rincian dan tanggal.
Tidak ada hewan yang ditandai hilang.
Pasar
Jasa, pekerjaan, dan barang dijual
Jasa
Pekerjaan
Dijual
Saya menawarkan jasa
Saya butuh orang untuk pekerjaan
Saya menjual sesuatu
Tambah iklan
Iklan saya
Judul iklan
Harga
Kategori
Desain
Pemrograman
Penulisan
Penerjemahan
Pemasaran
Elektronik
Rumah dan kebun
Pakaian
Kontak
Tulis minimal satu cara menghubungi Anda.
Hanya anggota yang masuk yang bisa melihat kontak Anda.
Masuk untuk melihat kontak.
HTMLCOIN tidak menahan pembayaran dan tidak memeriksa iklan. Jangan membayar orang asing di muka.
Jangan pasang hal ilegal, senjata, narkoba, konten dewasa, atau tawaran investasi.
Belum ada iklan di sini.
Cari
Anda bisa menambah hingga 10 iklan.
Iklan tertutup sendiri setelah 60 hari.
Tulis judul dan deskripsi.
Harga bisa dibicarakan
Pesanan dan obrolan
Menunggu jawaban
Sedang dikerjakan
Ditandai selesai
Tuntas
Dibatalkan
Terima
Tolak
Tandai selesai
Konfirmasi sudah tuntas
Batalkan pesanan ini
Belum ada apa-apa di sini.
Ini tidak dapat dibatalkan. Lanjutkan?
Konfirmasi hanya setelah Anda menerima pekerjaan atau barangnya.
Beri nilai anggota ini
Semua orang dapat membaca ulasan Anda.
Bintang
Tulis ulasan singkat
Kirim ulasan
Pesanan ini sudah ditutup.
Pesan layanan ini
Lamar pekerjaan ini
Tanya untuk membeli
Pesan Anda membuka obrolan. Anggota lain dapat menerima atau menolak.
Ulasan
Belum ada ulasan.
Anggota menulis ulasan ini. HTMLCOIN tidak memeriksanya.
Anda tidak dapat memesan iklan Anda sendiri.
Anda sudah punya pesanan terbuka di sini.
Tulis pesan.
Pesanan telah berubah. Buka lagi.
Pesanan telah berubah.
Terima kabar pesanan di Telegram
Buka Telegram
Kabar ini hanya memberi tahu bahwa ada hal baru. Isi pesannya tidak pernah ditampilkan.
Kabar pesanan aktif. Saya akan menulis saat pesanan berubah atau ada pesan masuk. Kirim /alerts untuk mematikannya.
Kabar pesanan nonaktif.
Ada kabar baru di pesanan HTMLCOIN Anda.
Tautan ini sudah kedaluwarsa. Buka "Pesanan dan obrolan" lalu coba lagi.
Kabar pesanan
Ikut babak ini
Anda ada di babak ini
{0} dari 10 pemain
Roda berputar saat ada 10 pemain, atau 10 menit setelah pemain kedua.
Babak {0}
Pemain
Tempat {0}
Pemenang terakhir
Belum ada babak yang selesai.
Selamat!
Anda menang!
{0} memenangkan babak {1}.
Babak gratis untuk bersenang-senang. Tidak ada biaya ikut dan tidak ada hadiah. Babak dengan HTMLCOIN belum dibuka.
Semua orang dapat melihat alamat dompet Anda saat Anda ikut.
Periksa hasilnya
Hasilnya benar.
Hasilnya tidak cocok. Harap beri tahu dukungan.
Cara pemenang dipilih
Sebelum babak dibuka, kami mengunci sebuah angka rahasia dan menampilkan sidik jarinya. Pemenang berasal dari angka itu dan daftar pemain, sehingga browser Anda dapat memeriksa hasilnya setelah itu.
Roda berputar dalam {0}
Anda memenangkan Lucky Spin babak {0}!
Ini babak gratis, jadi tidak ada hadiah.
Babak berikutnya
Pemungutan suara
Buat usulan dan beri suara dengan dompet Anda.
Usulan baru
Terbuka untuk pemungutan suara
Pemungutan suara selesai
Tidak diterima oleh tim
Berakhir pada {0}
{0} dompet telah memilih
Ya
Tidak
Abstain
Suara Anda
Tanda tangani dan pilih
Pilih satu jawaban.
Suara Anda tersimpan. Anda dapat mengubahnya sampai akhir.
Alamat, saldo, dan suara Anda bersifat publik.
Setiap suara dihitung dengan saldo HTML di blok {0}.
Saldo dihitung saat node kami mencapai blok ini.
Satu dompet dihitung paling banyak {0} HTML. Sedikitnya {1} dompet yang berisi HTML harus memilih.
Hasil: {0}
Dompet yang memilih belum cukup.
Hasil suara seri.
Tim memutuskan cara menjalankan hasilnya. Pemungutan suara ini tidak memindahkan koin.
Apa yang harus diputuskan?
Pilihan, satu per baris. Kosongkan untuk Ya, Tidak, dan Abstain.
Lama pemungutan suara (hari)
Kirim usulan
Tim memeriksa usulan sebelum pemungutan suara dibuka.
Belum ada usulan.
Pemungutan suara untuk usulan ini sudah ditutup.
Anda sudah punya 2 usulan yang menunggu.
Siapa yang memilih
Gunakan 2 sampai 6 pilihan yang berbeda.
Semua suara beserta tanda tangan
Peluncuran
Buat token HRC20 Anda sendiri setelah tim memeriksa proyek Anda.
Token baru
Token saya
Nama token
Simbol
Angka desimal
Semua token masuk ke dompet Anda. Jumlahnya tetap: tidak ada yang bisa membuat lebih banyak, menghentikan transfer, atau mengambil token kembali.
Kirim untuk diperiksa
Jangan membeli token hanya karena terdaftar di sini. Token bisa kehilangan seluruh nilainya.
Belum dibuat
Token sudah dibuat
Menunggu jaringan
Buat tokennya
Pembuatan token dibuka saat node kami selesai menyalin chain.
Biaya tim
Biaya jaringan, paling banyak
Anda membayar
Gas yang tidak terpakai kembali ke dompet Anda setelah beberapa blok.
HTML di dompet Anda tidak cukup.
Anda dapat memiliki hingga 3 proyek terbuka.
Gunakan 3 sampai 30 huruf Inggris atau angka untuk nama.
Gunakan 2 sampai 8 huruf Inggris atau angka untuk simbol.
Simbol ini sudah dipakai.
Tulis jumlahnya sebagai bilangan bulat.
Percobaan terakhir gagal. Tidak ada token yang dibuat, tetapi biaya jaringan terpakai.
Belum ada token di sini.
Kode sumber kontrak
Pembuat
Jaringan tidak menerima ini. Tidak ada token yang dibuat.
Setelah perubahan, tim memeriksa proyek lagi.
Ubah
Segera hadir
Kami menghadirkan halaman peluncuran untuk HTMLCOIN. Token HRC20 baru akan dimulai di sini.
Siapa pun dapat menjelaskan token: nama, simbol, jumlah, dan tujuannya.
Tim memeriksa setiap proyek sebelum ditampilkan.
Bersama halaman peluncuran, kami akan memulai DAO, organisasi otonom terdesentralisasi. Komunitas akan memutuskan HTMLCOIN bersama-sama.
Anggota membuat usulan tentang masa depan HTMLCOIN.
Anda memilih dengan dompet Anda. Gratis dan tidak ada koin yang berpindah.
Makin banyak HTML, makin besar bobot suara, dengan batas untuk setiap dompet.
Setiap suara ditandatangani dan bersifat publik, sehingga siapa pun dapat memeriksa hasilnya.
Tanggal pembukaan akan diumumkan di berita.
Segera hadir: peluncuran token dan DAO HTMLCOIN
Apa yang sudah siap di HTMLCOIN Hub
Dompet: buka yang lama atau buat baru, dan lihat saldo HTML dan HRC20 Anda.
Pasar: tawarkan jasa, cari kerja, dan jual barang, dengan pesanan, obrolan pribadi, dan ulasan.
Kartu digital dan profil hewan dengan tautan dan kode QR.
Lucky Spin: babak gratis bersama anggota lain.
Bot Telegram: seluruh hub sebagai aplikasi, dengan saldo dan kabar pesanan.
Buku bantuan, pencarian situs, white paper, dan dukungan, dalam 18 bahasa.
Node kami sedang menyalin chain. Pengiriman koin dibuka setelah kami mengujinya.
Buku bantuan
Cari di bantuan, halaman, token, dan iklan
Tidak ada hasil. Coba kata lain atau tanya dukungan.
Baca selengkapnya
Kabar baik: chain HTMLCOIN berjalan
Node lain tetap bekerja. Pada 25 Desember 2026 jaringan melewati blok 4,357,620, dan blok baru masih datang kira-kira setiap menit.
Kami hanya mengetahui beberapa node yang mutakhir. Chain memerlukan lebih banyak node, penambang, dan staker independen.
Kirim HTML
Kirim ke alamat ini
Jumlah dalam HTML
Kirim semua
Periksa rinciannya
Biaya jaringan
Terkirim. Akan terkonfirmasi saat blok berikutnya tiba.
Nomor transaksi
Jumlah terkecil adalah 0.01 HTML.
Tulis jumlahnya sebagai angka, misalnya 12.5.
Jaringan tidak menerima ini. Tidak ada koin yang terkirim.
Periksa alamat dengan teliti. Koin yang terkirim ke alamat salah tidak bisa kembali.
Jawabannya hilang. Periksa saldo Anda sebelum mencoba lagi.
Koin Anda terbagi dalam banyak bagian kecil. Kirim jumlah yang lebih kecil.
Sisa koin Anda kembali bersama blok berikutnya.
Token terdaftar
Semua token HRC20 di chain
Siapa pun bisa membuat token dengan nama apa pun. Bandingkan kontraknya sebelum percaya.
Belum diperiksa
Dompet yang pernah memakainya
Daftarkan token Anda
Kontrak token
Biaya pendaftaran
Tim memeriksa token lebih dulu. Anda membayar biayanya hanya setelah itu.
Bayar biaya dan daftarkan
Terdaftar
Menunggu pembayaran Anda
Token ini tidak ditemukan di chain.
Token ini sudah terdaftar.
Cari dengan nama, simbol, atau kontrak
Tampilkan lagi
Statistik
Blok terbaru: {0}
Staking
Anda sudah bisa melakukan staking dengan dompet desktop HTMLCOIN: biarkan terbuka dan tidak terkunci untuk staking. Staking dari dompet ini memerlukan pembaruan jaringan yang sedang kami siapkan.
Pendaftaran gratis. Tim memeriksa setiap token lebih dulu.
`;var eo=`Trang chủ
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
Bạn có thể nhận và xem coin. Chưa mở gửi coin. Đừng chuyển số tiền lớn vào đây lúc này.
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
Dùng khóa riêng (WIF)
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
Chưa mở gửi coin. Chúng tôi đang thử nghiệm trước.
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
Chưa có tin tức.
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
Kết nối ví
Nhấn nút, mở ví của bạn rồi chạm "Kết nối với bot". Khóa vẫn ở trên thiết bị của bạn.
Kết nối với bot
Đã kết nối. Bạn có thể quay lại cuộc trò chuyện.
Đã kết nối ví
Nút này đã hết hạn. Hãy gửi lại /login.
Không tìm thấy token HRC20 nào ở địa chỉ này.
Token khác, đội ngũ chưa kiểm tra
Việc tìm token vẫn đang chạy nên có thể còn thiếu.
Kết nối ví của bạn
Số dư HTML và token
Tất cả token HRC20 của bạn
Chi tiết một token
Hiện địa chỉ đã kết nối
Ngắt kết nối ví
Hãy gửi /login trước, hoặc gửi địa chỉ bắt đầu bằng H.
Danh thiếp
Thú cưng
Đăng nhập bằng ví
Ví của bạn ký một tin nhắn ngắn để chứng minh địa chỉ là của bạn. Không có coin nào di chuyển và không mất phí.
Đăng nhập
Đăng xuất
Hãy tạo hoặc mở ví trước.
Danh thiếp số
Chia sẻ thông tin liên hệ bằng một liên kết hoặc mã QR.
Lưu hồ sơ sức khỏe và tạo trang hữu ích khi thú cưng đi lạc.
Ai có liên kết đều xem được trang này. Chỉ thêm những gì bạn muốn chia sẻ.
Ảnh
Xóa ảnh
Tên
Công việc hoặc chức danh
Công ty
Giới thiệu
Điện thoại
Email
Trang web
Thành phố
Liên kết danh thiếp
Dùng 3 đến 40 chữ thường, số hoặc dấu gạch ngang.
Liên kết này đã có người dùng.
Màu
Hiện địa chỉ HTMLCOIN của tôi
Lưu
Đã lưu
Xem trang
Sao chép liên kết
Xóa hẳn
Xóa vĩnh viễn?
Lưu liên hệ
Gọi
Báo cáo trang này
Thêm thú cưng
Loài vật
Chó
Mèo
Chim
Thỏ
Ngựa
Giống
Ngày sinh
Hiện số điện thoại của tôi trên trang thú cưng
Thú cưng này bị lạc
Thú cưng bị lạc
BỊ LẠC
Nếu bạn tìm thấy thú cưng này, hãy liên hệ chủ của nó.
Hồ sơ sức khỏe
Tiêm phòng
Khám thú y
Thuốc
Chi tiết
Ngày
Ngày tiếp theo
Thêm
Chỉ bạn xem được hồ sơ này.
Trang này không tồn tại.
Hãy viết tên.
Không dùng được ảnh này. Hãy chọn ảnh JPG hoặc PNG.
Bạn có thể thêm tối đa 5 thú cưng.
Hãy đăng nhập lại.
Hãy viết chi tiết và ngày.
Không có thú cưng nào được báo lạc.
Chợ
Dịch vụ, việc làm và đồ cần bán
Dịch vụ
Việc làm
Đồ bán
Tôi cung cấp dịch vụ
Tôi cần người làm việc
Tôi bán đồ
Thêm tin
Tin của tôi
Tiêu đề tin
Giá
Danh mục
Thiết kế
Lập trình
Viết lách
Dịch thuật
Tiếp thị
Điện tử
Nhà và vườn
Quần áo
Liên hệ
Hãy viết ít nhất một cách liên hệ.
Chỉ thành viên đã đăng nhập mới thấy thông tin liên hệ của bạn.
Đăng nhập để xem thông tin liên hệ.
HTMLCOIN không giữ tiền và không kiểm tra tin. Đừng trả trước cho người lạ.
Không đăng thứ bất hợp pháp, vũ khí, ma túy, nội dung người lớn hoặc lời mời đầu tư.
Chưa có tin nào ở đây.
Tìm
Bạn có thể thêm tối đa 10 tin.
Tin tự đóng sau 60 ngày.
Hãy viết tiêu đề và mô tả.
Giá thỏa thuận
Đơn hàng và trò chuyện
Đang chờ trả lời
Đang thực hiện
Đã đánh dấu là xong
Hoàn tất
Đã hủy
Chấp nhận
Từ chối
Đánh dấu là xong
Xác nhận đã hoàn tất
Hủy đơn hàng này
Chưa có gì ở đây.
Không thể hoàn tác việc này. Tiếp tục?
Chỉ xác nhận sau khi bạn đã nhận được công việc hoặc món hàng.
Đánh giá thành viên này
Mọi người đều có thể đọc đánh giá của bạn.
Số sao
Viết một đánh giá ngắn
Gửi đánh giá
Đơn hàng này đã đóng.
Đặt dịch vụ này
Ứng tuyển công việc này
Hỏi mua
Tin nhắn của bạn sẽ mở cuộc trò chuyện. Thành viên kia có thể chấp nhận hoặc từ chối.
Đánh giá
Chưa có đánh giá nào.
Các đánh giá này do thành viên viết. HTMLCOIN không kiểm tra chúng.
Bạn không thể đặt tin đăng của chính mình.
Bạn đã có một đơn hàng đang mở ở đây.
Hãy viết tin nhắn.
Đơn hàng đã thay đổi. Hãy mở lại.
Đơn hàng đã thay đổi.
Nhận thông báo đơn hàng trên Telegram
Mở Telegram
Thông báo chỉ cho biết có tin mới. Nội dung tin nhắn không bao giờ hiện ra.
Đã bật thông báo đơn hàng. Tôi sẽ nhắn bạn khi đơn hàng thay đổi hoặc có tin nhắn. Gửi /alerts để tắt.
Đã tắt thông báo đơn hàng.
Có tin mới trong đơn hàng HTMLCOIN của bạn.
Liên kết này đã hết hạn. Hãy mở "Đơn hàng và trò chuyện" rồi thử lại.
Thông báo đơn hàng
Tham gia vòng này
Bạn đang ở trong vòng này
{0} trên 10 người chơi
Vòng quay bắt đầu khi đủ 10 người chơi, hoặc 10 phút sau người thứ hai.
Vòng {0}
Người chơi
Chỗ {0}
Người thắng gần đây
Chưa có vòng nào kết thúc.
Chúc mừng!
Bạn đã thắng!
{0} đã thắng vòng {1}.
Các vòng miễn phí để giải trí. Không có phí tham gia và không có giải thưởng. Các vòng dùng HTMLCOIN chưa mở.
Mọi người có thể thấy địa chỉ ví của bạn khi bạn tham gia.
Kiểm tra kết quả
Kết quả đúng.
Kết quả không khớp. Vui lòng báo cho bộ phận hỗ trợ.
Cách chọn người thắng
Trước khi mở một vòng, chúng tôi khóa một số bí mật và hiển thị dấu vân tay của nó. Người thắng được tính từ số đó và danh sách người chơi, nên trình duyệt của bạn có thể kiểm tra kết quả sau đó.
Vòng quay bắt đầu sau {0}
Bạn đã thắng Lucky Spin vòng {0}!
Đây là vòng miễn phí nên không có giải thưởng.
Vòng tiếp theo
Bỏ phiếu
Đưa ra đề xuất và bỏ phiếu bằng ví của bạn.
Đề xuất mới
Đang mở bỏ phiếu
Đã kết thúc bỏ phiếu
Đội ngũ không chấp nhận
Kết thúc vào {0}
{0} ví đã bỏ phiếu
Có
Không
Phiếu trắng
Phiếu của bạn
Ký và bỏ phiếu
Hãy chọn một câu trả lời.
Đã lưu phiếu của bạn. Bạn có thể đổi cho đến khi kết thúc.
Địa chỉ, số dư và phiếu của bạn được công khai.
Mỗi phiếu được tính theo số dư HTML tại khối {0}.
Số dư sẽ được tính khi nút của chúng tôi đến khối này.
Mỗi ví được tính tối đa {0} HTML. Cần ít nhất {1} ví có HTML bỏ phiếu.
Kết quả: {0}
Chưa đủ số ví bỏ phiếu.
Kết quả hòa.
Đội ngũ quyết định cách thực hiện kết quả. Việc bỏ phiếu không di chuyển coin nào.
Cần quyết định điều gì?
Các lựa chọn, mỗi dòng một mục. Để trống nếu dùng Có, Không và Phiếu trắng.
Số ngày bỏ phiếu
Gửi đề xuất
Đội ngũ kiểm tra đề xuất trước khi mở bỏ phiếu.
Chưa có đề xuất nào.
Đã đóng bỏ phiếu cho đề xuất này.
Bạn đã có 2 đề xuất đang chờ.
Ai đã bỏ phiếu
Dùng từ 2 đến 6 lựa chọn khác nhau.
Tất cả phiếu kèm chữ ký
Bệ phóng
Tạo token HRC20 của riêng bạn sau khi đội ngũ kiểm tra dự án.
Token mới
Token của tôi
Tên token
Ký hiệu
Số chữ số thập phân
Tất cả token vào ví của bạn. Tổng cung cố định: không ai có thể tạo thêm, chặn chuyển token hoặc lấy lại token.
Gửi để kiểm tra
Đừng mua token chỉ vì nó có trong danh sách này. Token có thể mất toàn bộ giá trị.
Chưa được tạo
Đã tạo token
Đang chờ mạng
Tạo token này
Việc tạo token sẽ mở khi nút của chúng tôi sao chép xong chuỗi.
Phí của đội ngũ
Phí mạng, tối đa
Bạn trả
Gas chưa dùng sẽ trở về ví của bạn sau một số khối.
Ví của bạn không đủ HTML.
Bạn có thể có tối đa 3 dự án đang mở.
Dùng từ 3 đến 30 chữ cái tiếng Anh hoặc chữ số cho tên.
Dùng từ 2 đến 8 chữ cái tiếng Anh hoặc chữ số cho ký hiệu.
Ký hiệu này đã được dùng.
Viết tổng cung bằng số nguyên.
Lần thử trước thất bại. Không có token nào được tạo, nhưng phí mạng đã bị dùng.
Chưa có token nào ở đây.
Mã nguồn hợp đồng
Người tạo
Mạng không chấp nhận. Không có token nào được tạo.
Sau khi thay đổi, đội ngũ sẽ kiểm tra lại dự án.
Sửa
Sắp ra mắt
Chúng tôi mang bệ phóng đến HTMLCOIN. Các token HRC20 mới sẽ bắt đầu tại đây.
Ai cũng có thể mô tả một token: tên, ký hiệu, tổng cung và mục đích.
Đội ngũ kiểm tra từng dự án trước khi hiển thị.
Cùng với bệ phóng, chúng tôi sẽ mở DAO, tổ chức tự trị phi tập trung. Cộng đồng sẽ cùng nhau quyết định về HTMLCOIN.
Thành viên đưa ra đề xuất về tương lai của HTMLCOIN.
Bạn bỏ phiếu bằng ví. Miễn phí và không có coin nào di chuyển.
Càng nhiều HTML thì phiếu càng nặng, có giới hạn cho mỗi ví.
Mỗi phiếu đều có chữ ký và công khai, nên ai cũng kiểm tra được kết quả.
Ngày mở sẽ được thông báo trong mục tin tức.
Sắp ra mắt: bệ phóng và DAO của HTMLCOIN
Những gì đã sẵn sàng trong HTMLCOIN Hub
Ví: mở ví cũ hoặc tạo ví mới, xem số dư HTML và HRC20.
Chợ: cung cấp dịch vụ, tìm việc và bán hàng, có đơn hàng, trò chuyện riêng và đánh giá.
Danh thiếp số và hồ sơ thú cưng có liên kết và mã QR.
Lucky Spin: các vòng miễn phí cùng thành viên khác.
Bot Telegram: toàn bộ hub như một ứng dụng, có số dư và thông báo đơn hàng.
Sách trợ giúp, tìm kiếm, sách trắng và hỗ trợ bằng 18 ngôn ngữ.
Nút của chúng tôi đang sao chép chuỗi. Việc gửi coin sẽ mở sau khi chúng tôi thử nghiệm xong.
Sách trợ giúp
Tìm trong trợ giúp, trang, token và tin đăng
Không tìm thấy gì. Hãy thử từ khác hoặc hỏi bộ phận hỗ trợ.
Đọc thêm
Tin vui: chuỗi HTMLCOIN đang hoạt động
Các nút khác vẫn hoạt động. Ngày 25 tháng 12 năm 2026, mạng đã vượt khối 4,357,620 và khoảng mỗi phút vẫn có một khối mới.
Chúng tôi chỉ biết vài nút đang cập nhật. Chuỗi cần thêm nút, thợ đào và người stake độc lập.
Gửi HTML
Gửi đến địa chỉ này
Số lượng HTML
Gửi tất cả
Kiểm tra chi tiết
Phí mạng
Đã gửi. Giao dịch được xác nhận khi các khối tiếp theo đến.
Mã giao dịch
Số lượng nhỏ nhất là 0.01 HTML.
Viết số lượng bằng số, ví dụ 12.5.
Mạng không chấp nhận. Không có coin nào được gửi.
Hãy kiểm tra kỹ địa chỉ. Coin gửi sai địa chỉ không thể lấy lại.
Không nhận được phản hồi. Hãy xem số dư trước khi thử lại.
Coin của bạn nằm trong nhiều phần nhỏ. Hãy gửi số lượng ít hơn.
Phần coin còn lại sẽ trở về cùng khối tiếp theo.
Token đã niêm yết
Tất cả token HRC20 trên chuỗi
Ai cũng có thể tạo token với tên bất kỳ. Hãy so sánh hợp đồng trước khi tin tưởng.
Chưa kiểm tra
Số ví đã dùng
Niêm yết token của bạn
Hợp đồng của token
Phí niêm yết
Đội ngũ kiểm tra token trước. Bạn chỉ trả phí sau đó.
Trả phí và niêm yết
Đã niêm yết
Đang chờ bạn thanh toán
Không tìm thấy token này trên chuỗi.
Token này đã được niêm yết.
Tìm theo tên, ký hiệu hoặc hợp đồng
Xem thêm
Thống kê
Khối mới nhất: {0}
Stake
Bạn có thể stake ngay hôm nay bằng ví máy tính HTMLCOIN: giữ ví mở và mở khóa để stake. Stake từ ví này cần một bản cập nhật mạng mà chúng tôi đang chuẩn bị.
Niêm yết miễn phí. Đội ngũ kiểm tra từng token trước.
`;var no=`홈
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
코인을 받고 볼 수 있습니다. 전송은 아직 열리지 않았습니다. 아직 큰 금액을 옮기지 마세요.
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
개인 키 사용 (WIF)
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
전송은 아직 열리지 않았습니다. 먼저 시험하고 있습니다.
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
아직 소식이 없습니다.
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
지갑 연결
버튼을 누르고 지갑을 연 다음 "봇에 연결"을 누르세요. 키는 내 기기에만 있습니다.
봇에 연결
연결되었습니다. 대화로 돌아가세요.
지갑이 연결되었습니다
버튼이 만료되었습니다. /login을 다시 보내세요.
이 주소에서 HRC20 토큰을 찾지 못했습니다.
팀이 확인하지 않은 다른 토큰
토큰 검색이 진행 중이라 일부가 빠질 수 있습니다.
내 지갑 연결
HTML과 토큰 잔액
내 모든 HRC20 토큰
토큰 하나의 상세 정보
연결된 주소 보기
지갑 연결 해제
먼저 /login을 보내거나 H로 시작하는 주소를 보내세요.
명함
반려동물
지갑으로 로그인
지갑이 짧은 메시지에 서명해 주소가 본인 것임을 증명합니다. 코인은 이동하지 않으며 수수료도 없습니다.
로그인
로그아웃
먼저 지갑을 만들거나 여세요.
디지털 명함
링크 하나나 QR 코드로 연락처를 공유하세요.
건강 기록을 보관하고 잃어버렸을 때 도움이 되는 페이지를 만드세요.
링크가 있는 사람은 누구나 이 페이지를 볼 수 있습니다. 공유하고 싶은 내용만 적으세요.
사진
사진 삭제
이름
직업 또는 직함
회사
소개
전화
이메일
웹사이트
도시
명함 링크
영문 소문자, 숫자, 하이픈으로 3~40자를 쓰세요.
이미 사용 중인 링크입니다.
색상
내 HTMLCOIN 주소 표시
저장
저장됨
페이지 보기
링크 복사
삭제
완전히 삭제할까요?
연락처 저장
전화 걸기
이 페이지 신고
반려동물 추가
동물
개
고양이
새
토끼
말
품종
생일
반려동물 페이지에 내 전화번호 표시
이 반려동물을 잃어버렸습니다
잃어버린 반려동물
실종
이 반려동물을 찾으셨다면 주인에게 연락해 주세요.
건강 기록
예방접종
동물병원 방문
약
세부 내용
날짜
다음 날짜
추가
이 기록은 본인만 볼 수 있습니다.
없는 페이지입니다.
이름을 쓰세요.
이 사진은 쓸 수 없습니다. JPG나 PNG 이미지를 고르세요.
최대 5마리까지 추가할 수 있습니다.
다시 로그인하세요.
세부 내용과 날짜를 쓰세요.
실종으로 표시된 반려동물이 없습니다.
마켓
서비스, 일거리, 판매 물건
서비스
일거리
판매
서비스를 제공합니다
일할 사람을 찾습니다
물건을 팝니다
글 올리기
내 글
글 제목
가격
분류
디자인
프로그래밍
글쓰기
번역
마케팅
전자제품
집과 정원
의류
연락처
연락 방법을 하나 이상 쓰세요.
로그인한 회원만 연락처를 볼 수 있습니다.
연락처를 보려면 로그인하세요.
HTMLCOIN은 결제를 보관하거나 글을 검사하지 않습니다. 모르는 사람에게 미리 돈을 보내지 마세요.
불법 물건, 무기, 마약, 성인물, 투자 제안은 올리지 마세요.
아직 글이 없습니다.
검색
최대 10개까지 올릴 수 있습니다.
글은 60일 뒤 자동으로 닫힙니다.
제목과 설명을 쓰세요.
가격 협의
주문 및 채팅
답변 대기 중
진행 중
작업 끝으로 표시됨
완료됨
취소됨
수락
거절
작업 끝으로 표시
완료 확인
이 주문 취소
아직 아무것도 없습니다.
되돌릴 수 없습니다. 계속할까요?
작업물이나 물건을 받은 후에만 확인하세요.
이 회원 평가하기
누구나 내 후기를 읽을 수 있습니다.
별점
짧은 후기를 쓰세요
후기 보내기
이 주문은 종료되었습니다.
이 서비스 주문하기
이 일에 지원하기
구매 문의
메시지를 보내면 채팅이 열립니다. 상대 회원이 수락하거나 거절할 수 있습니다.
후기
아직 후기가 없습니다.
이 후기는 회원이 씁니다. HTMLCOIN은 확인하지 않습니다.
자신의 글은 주문할 수 없습니다.
여기에 이미 진행 중인 주문이 있습니다.
메시지를 쓰세요.
주문이 변경되었습니다. 다시 여세요.
주문이 변경되었습니다.
텔레그램으로 주문 알림 받기
텔레그램 열기
알림은 새 소식이 있다는 것만 알려 줍니다. 메시지 내용은 표시하지 않습니다.
주문 알림이 켜졌습니다. 주문이 바뀌거나 메시지가 오면 알려 드리겠습니다. 끄려면 /alerts를 보내세요.
주문 알림이 꺼졌습니다.
HTMLCOIN 주문에 새 소식이 있습니다.
이 링크는 만료되었습니다. "주문 및 채팅"을 열고 다시 시도하세요.
주문 알림
이번 라운드 참여하기
이번 라운드에 참여 중입니다
10명 중 {0}명
10명이 모이거나 두 번째 참여자 이후 10분이 지나면 휠이 돌아갑니다.
라운드 {0}
참여자
자리 {0}
최근 당첨자
아직 끝난 라운드가 없습니다.
축하합니다!
당첨되었습니다!
{0} 님이 라운드 {1}에서 당첨되었습니다.
재미로 하는 무료 라운드입니다. 참가비도 상금도 없습니다. HTMLCOIN 라운드는 열려 있지 않습니다.
참여하면 누구나 내 지갑 주소를 볼 수 있습니다.
결과 확인
결과가 맞습니다.
결과가 일치하지 않습니다. 지원팀에 알려 주세요.
당첨자를 정하는 방법
라운드가 열리기 전에 비밀 숫자를 고정하고 그 지문을 보여 줍니다. 당첨자는 그 숫자와 참여자 목록으로 정해지므로 나중에 브라우저에서 결과를 확인할 수 있습니다.
{0} 후에 휠이 돌아갑니다
럭키 스핀 라운드 {0}에서 당첨되었습니다!
무료 라운드라서 상금이 없습니다.
다음 라운드
투표
제안을 올리고 지갑으로 투표하세요.
새 제안
투표 진행 중
투표 종료
팀에서 승인하지 않음
{0}에 종료
{0}개 지갑이 투표함
찬성
반대
기권
내 투표
서명하고 투표하기
답을 하나 선택하세요.
투표가 저장되었습니다. 종료 전까지 바꿀 수 있습니다.
내 주소, 잔액, 투표 내용은 공개됩니다.
각 표는 블록 {0}의 HTML 잔액으로 계산됩니다.
우리 노드가 이 블록에 도달하면 잔액이 계산됩니다.
지갑 하나는 최대 {0} HTML까지 계산됩니다. HTML이 있는 지갑이 최소 {1}개 투표해야 합니다.
결과: {0}
투표한 지갑이 부족합니다.
동률입니다.
결과를 어떻게 실행할지는 팀이 결정합니다. 투표 자체로 코인이 이동하지는 않습니다.
무엇을 결정해야 하나요?
선택지를 한 줄에 하나씩 쓰세요. 찬성, 반대, 기권을 쓰려면 비워 두세요.
투표 기간(일)
제안 보내기
투표를 열기 전에 팀이 제안을 확인합니다.
아직 제안이 없습니다.
이 제안의 투표는 종료되었습니다.
이미 대기 중인 제안이 2개 있습니다.
투표한 지갑
서로 다른 선택지를 2~6개 입력하세요.
서명이 포함된 전체 투표
런치패드
팀이 프로젝트를 확인한 뒤 나만의 HRC20 토큰을 만드세요.
새 토큰
내 토큰
토큰 이름
심볼
소수 자릿수
모든 토큰은 내 지갑으로 들어옵니다. 공급량은 고정이며 누구도 추가 발행, 전송 중지, 토큰 회수를 할 수 없습니다.
검토 요청하기
여기에 있다는 이유만으로 토큰을 사지 마세요. 토큰은 가치를 모두 잃을 수 있습니다.
아직 생성되지 않음
토큰 생성됨
네트워크 대기 중
토큰 만들기
토큰 생성은 우리 노드가 체인 복사를 마치면 열립니다.
팀 수수료
네트워크 수수료(최대)
지불 금액
사용하지 않은 가스는 몇 블록 후 지갑으로 돌아옵니다.
지갑에 HTML이 부족합니다.
진행 중인 프로젝트는 최대 3개까지 가능합니다.
이름은 영문자 또는 숫자 3~30자로 쓰세요.
심볼은 영문자 또는 숫자 2~8자로 쓰세요.
이미 사용 중인 심볼입니다.
공급량은 정수로 쓰세요.
지난 시도가 실패했습니다. 토큰은 만들어지지 않았지만 네트워크 수수료는 사용되었습니다.
아직 토큰이 없습니다.
계약 소스 코드
만든 사람
네트워크가 받아들이지 않았습니다. 토큰이 만들어지지 않았습니다.
변경 후에는 팀이 프로젝트를 다시 확인합니다.
수정
곧 공개
HTMLCOIN에 런치패드를 선보입니다. 새로운 HRC20 토큰이 여기서 시작됩니다.
누구나 토큰의 이름, 심볼, 공급량, 목적을 소개할 수 있습니다.
팀이 모든 프로젝트를 공개 전에 확인합니다.
런치패드와 함께 탈중앙화 자율 조직인 DAO를 시작합니다. HTMLCOIN의 일을 커뮤니티가 함께 결정합니다.
회원은 HTMLCOIN의 미래에 대해 제안합니다.
지갑으로 투표합니다. 무료이며 코인은 움직이지 않습니다.
HTML이 많을수록 표의 비중이 커지며 지갑마다 한도가 있습니다.
모든 표는 서명되고 공개되므로 누구나 결과를 확인할 수 있습니다.
공개 날짜는 소식에서 알려 드립니다.
곧 공개: HTMLCOIN 런치패드와 DAO
HTMLCOIN 허브에 준비된 기능
지갑: 예전 지갑을 열거나 새로 만들고 HTML과 HRC20 잔액을 확인하세요.
마켓: 서비스 제공, 일자리 찾기, 물품 판매를 주문, 비공개 채팅, 후기와 함께 이용하세요.
링크와 QR 코드가 있는 디지털 명함과 반려동물 프로필.
럭키 스핀: 다른 회원과 함께하는 무료 라운드.
텔레그램 봇: 허브 전체를 앱처럼, 잔액과 주문 알림까지.
도움말 책, 사이트 검색, 백서, 지원을 18개 언어로 제공합니다.
우리 노드가 체인을 복사하고 있습니다. 코인 전송은 시험을 마친 후 열립니다.
도움말 책
도움말, 페이지, 토큰, 게시글 검색
찾은 결과가 없습니다. 다른 단어로 찾거나 지원팀에 문의하세요.
더 읽기
좋은 소식: HTMLCOIN 체인이 작동하고 있습니다
다른 노드들은 계속 작동했습니다. 2026년 12월 25일 네트워크는 블록 4,357,620을 넘었으며 지금도 약 1분마다 새 블록이 나옵니다.
최신 상태인 노드는 몇 개만 알고 있습니다. 체인에는 더 많은 독립 노드, 채굴자, 스테이커가 필요합니다.
HTML 보내기
이 주소로 보내기
HTML 금액
모두 보내기
내용을 확인하세요
네트워크 수수료
보냈습니다. 다음 블록들이 도착하면 확정됩니다.
거래 번호
최소 금액은 0.01 HTML입니다.
금액을 숫자로 쓰세요. 예: 12.5
네트워크가 받아들이지 않았습니다. 코인이 전송되지 않았습니다.
주소를 꼼꼼히 확인하세요. 잘못된 주소로 보낸 코인은 돌아오지 않습니다.
응답을 받지 못했습니다. 다시 시도하기 전에 잔액을 확인하세요.
코인이 작은 조각으로 많이 나뉘어 있습니다. 더 적은 금액을 보내세요.
남은 코인은 다음 블록과 함께 돌아옵니다.
등록된 토큰
체인의 모든 HRC20 토큰
누구나 어떤 이름으로든 토큰을 만들 수 있습니다. 믿기 전에 계약 주소를 비교하세요.
확인되지 않음
사용한 지갑 수
내 토큰 등록하기
토큰 계약
등록 수수료
팀이 먼저 토큰을 확인합니다. 수수료는 그 후에만 냅니다.
수수료를 내고 등록하기
등록됨
결제를 기다리는 중
체인에서 이 토큰을 찾지 못했습니다.
이미 등록된 토큰입니다.
이름, 심볼, 계약으로 검색
더 보기
통계
최신 블록: {0}
스테이킹
HTMLCOIN 데스크톱 지갑으로 지금 바로 스테이킹할 수 있습니다. 지갑을 열어 두고 스테이킹용으로 잠금 해제해 두세요. 이 지갑에서 스테이킹하려면 네트워크 업데이트가 필요하며 준비 중입니다.
등록은 무료입니다. 팀이 먼저 모든 토큰을 확인합니다.
`;var ao=`ホーム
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
コインの受け取りと確認ができます。送付はまだ開いていません。まだ大きな金額を移さないでください。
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
秘密鍵を使う (WIF)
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
送付はまだ開いていません。先にテストしています。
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
お知らせはまだありません。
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
ウォレットを接続
ボタンを押してウォレットを開き、「ボットに接続」をタップしてください。鍵は端末に残ります。
ボットに接続
接続しました。チャットに戻れます。
ウォレットを接続しました
このボタンは期限切れです。もう一度/loginを送ってください。
このアドレスにHRC20トークンは見つかりませんでした。
チームが確認していない他のトークン
トークンの検索中のため、一部が表示されない場合があります。
ウォレットを接続する
HTMLとトークンの残高
すべてのHRC20トークン
1つのトークンの詳細
接続中のアドレスを表示
ウォレットの接続を解除
先に/loginを送るか、Hで始まるアドレスを送ってください。
名刺
ペット
ウォレットでログイン
ウォレットが短いメッセージに署名し、アドレスがあなたのものだと示します。コインは動かず、手数料もかかりません。
ログイン
ログアウト
先にウォレットを作るか開いてください。
デジタル名刺
連絡先を1つのリンクまたはQRコードで共有できます。
健康記録を残し、迷子のときに役立つページを作れます。
リンクを知っている人は誰でもこのページを見られます。公開したい内容だけを書いてください。
写真
写真を削除
名前
仕事または肩書き
会社
紹介
電話
メール
ウェブサイト
都市
名刺のリンク
半角の英小文字、数字、ハイフンで3～40文字にしてください。
このリンクはすでに使われています。
色
自分のHTMLCOINアドレスを表示
保存
保存しました
ページを見る
リンクをコピー
消去
完全に消去しますか？
連絡先を保存
電話する
このページを報告
ペットを追加
動物
犬
猫
鳥
うさぎ
馬
品種
生年月日
ペットのページに電話番号を表示
このペットは迷子です
迷子のペット
迷子
このペットを見つけた方は、飼い主にご連絡ください。
健康記録
予防接種
動物病院
薬
内容
日付
次回の日付
追加
この記録はあなただけが見られます。
このページはありません。
名前を書いてください。
この写真は使えません。JPGまたはPNGを選んでください。
ペットは5匹まで追加できます。
もう一度ログインしてください。
内容と日付を書いてください。
迷子として登録されたペットはいません。
マーケット
サービス、仕事、売りたい物
サービス
仕事
売ります
サービスを提供します
仕事を頼める人を探しています
物を売ります
掲載を追加
自分の掲載
掲載の題名
価格
カテゴリー
デザイン
プログラミング
文章
翻訳
マーケティング
電子機器
家と庭
衣類
連絡先
連絡方法を1つ以上書いてください。
連絡先を見られるのはログインした会員だけです。
連絡先を見るにはログインしてください。
HTMLCOINは代金を預からず、掲載内容も確認しません。知らない人に前払いしないでください。
違法な物、武器、薬物、成人向けの内容、投資の勧誘は掲載しないでください。
まだ掲載はありません。
検索
掲載は10件まで追加できます。
掲載は60日後に自動で終了します。
題名と説明を書いてください。
価格は相談
注文とチャット
返事待ち
進行中
作業済みとしてマーク
完了
キャンセル済み
承諾する
断る
作業済みにする
完了を確認する
この注文をキャンセル
まだ何もありません。
元に戻せません。続けますか?
仕事や品物を受け取ってから確認してください。
このメンバーを評価する
あなたのレビューは誰でも読めます。
星の数
短いレビューを書く
レビューを送信
この注文は終了しました。
このサービスを注文する
この仕事に応募する
購入を相談する
メッセージを送るとチャットが始まります。相手は承諾または断ることができます。
レビュー
まだレビューはありません。
レビューはメンバーが書いたものです。HTMLCOINは内容を確認しません。
自分の掲載は注文できません。
ここにはすでに進行中の注文があります。
メッセージを書いてください。
注文の状態が変わりました。もう一度開いてください。
注文の状態が変わりました。
注文のお知らせをTelegramで受け取る
Telegramを開く
お知らせは更新があることだけを伝えます。メッセージの内容は表示しません。
注文のお知らせはオンです。注文の変更やメッセージの到着をお知らせします。オフにするには /alerts を送ってください。
注文のお知らせはオフです。
HTMLCOINの注文に更新があります。
このリンクは期限切れです。「注文とチャット」を開いてもう一度お試しください。
注文のお知らせ
このラウンドに参加する
このラウンドに参加中です
10人中{0}人
10人そろうか、2人目の参加から10分たつとホイールが回ります。
ラウンド{0}
参加者
席{0}
最近の当選者
終了したラウンドはまだありません。
おめでとうございます!
当選しました!
{0}さんがラウンド{1}で当選しました。
楽しむための無料ラウンドです。参加費も賞品もありません。HTMLCOINを使うラウンドは開いていません。
参加すると、あなたのウォレットアドレスは誰にでも見えます。
結果を確認する
結果は正しいです。
結果が一致しません。サポートに連絡してください。
当選者の決め方
ラウンドを開く前に秘密の数字を固定し、その指紋を表示します。当選者はその数字と参加者の一覧から決まるため、後からブラウザーで結果を確認できます。
あと{0}でホイールが回ります
ラッキースピンのラウンド{0}で当選しました!
無料ラウンドのため、賞品はありません。
次のラウンド
投票
提案を出し、ウォレットで投票できます。
新しい提案
投票受付中
投票は終了しました
チームは承認しませんでした
{0}に終了
{0}個のウォレットが投票
賛成
反対
棄権
あなたの投票
署名して投票する
答えを1つ選んでください。
投票を保存しました。終了まで変更できます。
アドレス、残高、投票内容は公開されます。
各票はブロック{0}時点のHTML残高で数えます。
残高は、当方のノードがこのブロックに届いた時点で数えます。
1つのウォレットは最大{0} HTMLまで数えます。HTMLを持つウォレットが{1}個以上投票する必要があります。
結果:{0}
投票したウォレットが足りません。
同数でした。
結果の実行方法はチームが決めます。投票そのものでコインは動きません。
何を決めますか?
選択肢を1行に1つずつ書いてください。賛成・反対・棄権にする場合は空欄のままにします。
投票の日数
提案を送る
投票を始める前にチームが提案を確認します。
提案はまだありません。
この提案の投票は締め切られました。
確認待ちの提案がすでに2件あります。
投票したウォレット
異なる選択肢を2~6個書いてください。
署名付きのすべての投票
ローンチパッド
チームがプロジェクトを確認した後、自分のHRC20トークンを作れます。
新しいトークン
自分のトークン
トークン名
シンボル
小数点以下の桁数
すべてのトークンはあなたのウォレットに入ります。発行量は固定で、追加発行、送付の停止、回収は誰にもできません。
確認を依頼する
ここに載っているという理由だけでトークンを買わないでください。価値がすべて失われることがあります。
まだ作成されていません
トークン作成済み
ネットワーク待ち
トークンを作成する
トークンの作成は、ノードがチェーンのコピーを終えると開きます。
チーム手数料
ネットワーク手数料(最大)
支払額
使われなかったガスは、数ブロック後にウォレットへ戻ります。
ウォレットのHTMLが足りません。
進行中のプロジェクトは3件までです。
名前は英字または数字3~30文字で入力してください。
シンボルは英字または数字2~8文字で入力してください。
このシンボルはすでに使われています。
発行量は整数で入力してください。
前回は失敗しました。トークンは作られませんでしたが、ネットワーク手数料は使われました。
トークンはまだありません。
コントラクトのソースコード
作成者
ネットワークに受け付けられませんでした。トークンは作られていません。
変更すると、チームがもう一度プロジェクトを確認します。
編集
近日公開
HTMLCOINにローンチパッドを用意しています。新しいHRC20トークンはここから始まります。
名前、シンボル、発行量、目的など、誰でもトークンを紹介できます。
公開する前に、チームが各プロジェクトを確認します。
ローンチパッドと一緒に、分散型自律組織であるDAOを始めます。HTMLCOINのことはコミュニティが一緒に決めます。
メンバーがHTMLCOINの将来について提案します。
ウォレットで投票します。無料で、コインは動きません。
HTMLが多いほど票の重みが増えますが、ウォレットごとに上限があります。
すべての票は署名され公開されるので、誰でも結果を確認できます。
公開日はお知らせで発表します。
近日公開:HTMLCOINのローンチパッドとDAO
HTMLCOINハブで使えるもの
ウォレット:古いものを開くか新しく作り、HTMLとHRC20の残高を確認できます。
マーケット:サービスの提供、仕事探し、販売を、注文、非公開チャット、レビュー付きで行えます。
リンクとQRコード付きのデジタル名刺とペットのプロフィール。
ラッキースピン:ほかのメンバーと遊ぶ無料ラウンド。
Telegramボット:ハブ全体をアプリのように使え、残高と注文のお知らせも届きます。
ヘルプブック、サイト内検索、ホワイトペーパー、サポートを18言語で用意しています。
ノードがチェーンをコピーしています。コインの送付は、テストが終わってから開きます。
ヘルプブック
ヘルプ、ページ、トークン、掲載を検索
見つかりませんでした。別の言葉を試すか、サポートに聞いてください。
続きを読む
良いお知らせ:HTMLCOINのチェーンは動いています
ほかのノードは動き続けていました。2026年12月25日にネットワークはブロック4,357,620を超え、今も約1分ごとに新しいブロックが届きます。
最新の状態にあるノードは、わずかしか確認できていません。独立したノード、マイナー、ステーカーがもっと必要です。
HTMLを送る
このアドレスに送る
HTMLの数量
すべて送る
内容を確認してください
ネットワーク手数料
送りました。次のブロックが届くと確定します。
取引番号
最小の数量は0.01 HTMLです。
数量は数字で入力してください。例:12.5
ネットワークに受け付けられませんでした。コインは送られていません。
アドレスをよく確認してください。間違ったアドレスに送ったコインは戻りません。
返事が届きませんでした。もう一度試す前に残高を確認してください。
コインが多くの小さな単位に分かれています。数量を減らして送ってください。
残りのコインは次のブロックで戻ります。
掲載トークン
チェーン上のすべてのHRC20トークン
誰でも好きな名前でトークンを作れます。信頼する前にコントラクトを確認してください。
未確認
使ったウォレットの数
トークンを掲載する
トークンのコントラクト
掲載料
先にチームがトークンを確認します。支払いはその後です。
掲載料を払って掲載する
掲載済み
お支払い待ち
このトークンはチェーン上で見つかりませんでした。
このトークンはすでに掲載されています。
名前、シンボル、コントラクトで検索
もっと見る
統計
最新ブロック:{0}
ステーキング
HTMLCOINのデスクトップウォレットで今すぐステーキングできます。ウォレットを開き、ステーキング用にロックを解除しておいてください。このウォレットからのステーキングにはネットワークの更新が必要で、現在準備中です。
掲載は無料です。先にチームが各トークンを確認します。
`;var to=`首页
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
您可以接收和查看币。发送尚未开放。请暂时不要把大额资金转到这里。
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
使用私钥 (WIF)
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
发送尚未开放。我们正在先行测试。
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
还没有新闻。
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
连接钱包
点击按钮，打开钱包，然后点“连接到机器人”。密钥始终留在你的设备上。
连接到机器人
已连接，可以返回聊天。
钱包已连接
此按钮已过期，请重新发送 /login。
此地址没有找到 HRC20 代币。
其他代币，团队未核查
代币搜索仍在进行，可能有遗漏。
连接你的钱包
HTML 和代币余额
你的全部 HRC20 代币
某个代币的详情
显示已连接的地址
断开钱包
请先发送 /login，或发送以 H 开头的地址。
名片
宠物
用钱包登录
你的钱包会签署一条简短信息，证明该地址属于你。不会转移任何币，也不收费。
登录
退出登录
请先创建或打开钱包。
数字名片
用一个链接或二维码分享你的联系方式。
保存健康记录，并创建一个在宠物走失时有用的页面。
任何拿到链接的人都能看到此页面。只填写你愿意公开的内容。
照片
移除照片
名字
工作或职位
公司
介绍
电话
邮箱
网站
城市
名片链接
请使用 3 到 40 个小写字母、数字或连字符。
此链接已被使用。
颜色
显示我的 HTMLCOIN 地址
保存
已保存
查看页面
复制链接
删除
要永久删除吗？
保存联系人
拨打电话
举报此页面
添加宠物
动物
狗
猫
鸟
兔
马
品种
出生日期
在宠物页面显示我的电话号码
这只宠物走失了
走失的宠物
走失
如果你找到了这只宠物，请联系主人。
健康记录
疫苗
看兽医
药物
详情
日期
下次日期
添加
只有你能看到这些记录。
此页面不存在。
请填写名字。
无法使用这张照片。请选择 JPG 或 PNG 图片。
最多可添加 5 只宠物。
请重新登录。
请填写详情和日期。
没有标记为走失的宠物。
市场
服务、工作和出售物品
服务
工作
出售
我提供服务
我要找人做事
我要卖东西
发布信息
我的发布
信息标题
价格
分类
设计
编程
写作
翻译
营销
电子产品
家居与园艺
服装
联系方式
请至少填写一种联系方式。
只有已登录的会员能看到你的联系方式。
登录后可查看联系方式。
HTMLCOIN 不代管付款，也不审核信息。请勿向陌生人预付款。
禁止发布违法物品、武器、毒品、成人内容或投资邀约。
这里还没有信息。
搜索
最多可发布 10 条信息。
信息在 60 天后自动关闭。
请填写标题和说明。
价格面议
订单和聊天
等待答复
进行中
已标记为做完
已完成
已取消
接受
拒绝
标记为做完
确认已完成
取消此订单
这里还没有内容。
此操作无法撤销。要继续吗?
请在收到工作成果或物品后再确认。
评价此会员
所有人都能看到您的评价。
星级
写一条简短评价
发送评价
此订单已关闭。
订购此服务
申请此工作
咨询购买
您的消息会开启聊天。对方会员可以接受或拒绝。
评价
还没有评价。
这些评价由会员撰写,HTMLCOIN 不作核实。
您不能订购自己发布的内容。
您在这里已有一个未结束的订单。
请写一条消息。
订单已变更,请重新打开。
订单已变更。
在 Telegram 上接收订单提醒
打开 Telegram
提醒只会告知有新动态,绝不显示消息内容。
订单提醒已开启。订单有变化或收到消息时我会通知您。发送 /alerts 可关闭。
订单提醒已关闭。
您的 HTMLCOIN 订单有新动态。
此链接已过期。请打开“订单和聊天”后重试。
订单提醒
加入本轮
您已加入本轮
10 人中已有 {0} 人
满 10 人时转盘转动,或在第二位玩家加入 10 分钟后转动。
第 {0} 轮
玩家
位置 {0}
最近的获胜者
还没有结束的轮次。
恭喜!
您赢了!
{0} 赢得了第 {1} 轮。
免费轮次仅供娱乐,不收参加费,也没有奖品。使用 HTMLCOIN 的轮次尚未开放。
加入后,所有人都能看到您的钱包地址。
核对结果
结果正确。
结果不一致,请告知客服。
如何选出获胜者
每轮开放前,我们会锁定一个秘密数字并显示其指纹。获胜者由该数字和玩家名单得出,因此您的浏览器之后可以核对结果。
转盘将在 {0} 后转动
您赢得了幸运转盘第 {0} 轮!
这是免费轮次,因此没有奖品。
下一轮
投票
提出提案并用您的钱包投票。
新提案
正在投票
投票已结束
团队未接受
{0} 结束
已有 {0} 个钱包投票
赞成
反对
弃权
您的投票
签名并投票
请选择一个答案。
您的投票已保存,结束前可以更改。
您的地址、余额和投票是公开的。
每票按区块 {0} 时的 HTML 余额计算。
当我们的节点到达该区块时才会计算余额。
单个钱包最多按 {0} HTML 计算。至少需要 {1} 个持有 HTML 的钱包投票。
结果:{0}
投票的钱包数量不足。
投票结果持平。
如何执行结果由团队决定。投票本身不会转移任何币。
需要决定什么?
选项,每行一个。留空则使用赞成、反对和弃权。
投票天数
发送提案
开放投票前,团队会先审核提案。
还没有提案。
此提案的投票已关闭。
您已有 2 个提案在等待审核。
谁投了票
请填写 2 到 6 个不同的选项。
所有投票及签名
发射台
团队审核您的项目后,即可创建您自己的 HRC20 代币。
新代币
我的代币
代币名称
符号
小数位数
所有代币都会进入您的钱包。总量固定:任何人都不能增发、停止转账或收回代币。
提交审核
不要仅仅因为代币列在这里就购买。代币可能失去全部价值。
尚未创建
代币已创建
等待网络确认
创建该代币
我们的节点复制完链后,将开放代币创建。
团队费用
网络费用上限
您支付
未使用的 gas 会在若干区块后退回您的钱包。
您的钱包没有足够的 HTML。
您最多可以有 3 个进行中的项目。
名称请使用 3 到 30 个英文字母或数字。
符号请使用 2 到 8 个英文字母或数字。
此符号已被使用。
总量请填写整数。
上次尝试失败。没有创建代币,但网络费用已被消耗。
这里还没有代币。
合约源代码
创建者
网络没有接受此交易。没有创建代币。
修改后,团队会重新审核项目。
编辑
即将推出
我们将为 HTMLCOIN 带来发射台。新的 HRC20 代币将从这里开始。
任何人都可以介绍代币:名称、符号、总量和用途。
每个项目在展示前都由团队审核。
与发射台一起,我们将启动 DAO,即去中心化自治组织。社区将共同决定 HTMLCOIN 的事务。
会员就 HTMLCOIN 的未来提出提案。
您用钱包投票。免费,且不会转移任何币。
HTML 越多,投票权重越大,但每个钱包有上限。
每张票都有签名并公开,任何人都可以核对结果。
开放日期将在新闻中公布。
即将推出:HTMLCOIN 发射台和 DAO
HTMLCOIN 中心已有的功能
钱包:打开旧钱包或新建钱包,查看 HTML 和 HRC20 余额。
市场:提供服务、找工作、出售物品,并有订单、私聊和评价。
带链接和二维码的电子名片与宠物资料。
幸运转盘:与其他会员一起参加免费轮次。
Telegram 机器人:像应用一样使用整个中心,并有余额和订单提醒。
帮助手册、站内搜索、白皮书和支持,提供 18 种语言。
我们的节点正在复制链。测试完成后会开放发送币。
帮助手册
搜索帮助、页面、代币和发布内容
没有找到结果。请换个词或咨询客服。
阅读更多
好消息:HTMLCOIN 链正在运行
其他节点一直在运行。2026 年 12 月 25 日,网络已超过区块 4,357,620,目前仍约每分钟产生一个新区块。
我们只知道少数几个保持最新的节点。链需要更多独立的节点、矿工和质押者。
发送 HTML
发送到此地址
HTML 数量
全部发送
请核对详情
网络费用
已发送。后续区块到达后即可确认。
交易编号
最小数量为 0.01 HTML。
请用数字填写数量,例如 12.5。
网络没有接受此交易。没有发送任何币。
请仔细核对地址。发送到错误地址的币无法找回。
没有收到回应。再次尝试前请先查看余额。
您的币分成了许多小份。请减少发送数量。
剩余的币会随下一个区块返回。
已收录代币
链上所有 HRC20 代币
任何人都可以用任何名称创建代币。信任之前请核对合约。
未核实
使用过的钱包数
收录您的代币
代币合约
收录费
团队会先审核代币,审核通过后您才需付费。
支付费用并收录
已收录
等待您付款
在链上没有找到此代币。
此代币已被收录。
按名称、符号或合约搜索
显示更多
统计
最新区块:{0}
质押
您现在就可以用 HTMLCOIN 桌面钱包质押:保持钱包打开并为质押解锁。从本钱包质押需要网络更新,我们正在准备。
收录免费。团队会先审核每个代币。
`;var nl="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),En={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"};var oo={en:nn,tl:_t,ur:Kt,hi:Vt,ar:Ut,fa:Ft,es:Gt,pt:Yt,fr:Wt,de:Jt,nl:Zt,ru:$t,tr:Xt,id:Qt,vi:eo,ko:no,ja:ao,zh:to},ka=a=>a.trimEnd().split(`
`),li=new Map(ka(nn).map((a,e)=>[a,e]));var Cl=ka(nn);var ro=a=>!!oo[a],b=(a,e,...t)=>{let n=li.get(e);return(n===void 0?e:ka(oo[a]||nn)[n]).replace(/\{(\d)\}/g,(o,l)=>t[l])};function io(a){let e=a.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let t of[12,15,18,21,24])for(let n=0;n+t<=e.length;n++)if(Pt(e.slice(n,n+t).join(" ")))return!0;return a.split(/[^A-Za-z0-9]+/).some(t=>{if(/^(0x)?[0-9a-f]{64}$/i.test(t)||t.length<50||t.length>53)return!1;try{return qt(t),!0}catch{return!1}})}function Ne(a,e){a=String(a);let t=a[0]==="-";t&&(a=a.slice(1)),a=a.padStart(e+1,"0");let n=a.slice(0,a.length-e),o=e?a.slice(-e).replace(/0+$/,""):"";return(t?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(o?"."+o:"")}var di=`en|Open HTMLCOIN|Welcome to HTMLCOIN. Open the app for your wallet, news and support, or send me an address that starts with H to see its balance.|I deleted your message because it contained wallet words or a private key. That wallet is no longer safe. Make a new one and move your coins there when sending opens.|I will remember this address for /balance. Send /logout to delete it.|The address was deleted.
tl|Buksan ang HTMLCOIN|Maligayang pagdating sa HTMLCOIN. Buksan ang app para sa iyong wallet, balita at tulong, o magpadala ng address na nagsisimula sa H para makita ang balanse nito.|Binura ko ang iyong mensahe dahil may mga salita ito ng wallet o private key. Hindi na ligtas ang wallet na iyon. Gumawa ng bago at ilipat doon ang iyong mga coin kapag bukas na ang pagpapadala.|Tatandaan ko ang address na ito para sa /balance. Ipadala ang /logout para burahin ito.|Nabura na ang address.
ur|HTMLCOIN کھولیں|HTMLCOIN میں خوش آمدید۔ والٹ، خبروں اور مدد کے لیے ایپ کھولیں، یا بیلنس دیکھنے کے لیے H سے شروع ہونے والا ایڈریس بھیجیں۔|میں نے آپ کا پیغام مٹا دیا کیونکہ اس میں والٹ کے الفاظ یا پرائیویٹ کی تھی۔ وہ والٹ اب محفوظ نہیں۔ نیا والٹ بنائیں اور بھیجنے کی سہولت کھلنے پر اپنے کوائن اس میں منتقل کریں۔|یہ ایڈریس /balance کے لیے یاد رہے گا۔ مٹانے کے لیے /logout بھیجیں۔|ایڈریس مٹا دیا گیا۔
hi|HTMLCOIN खोलें|HTMLCOIN में आपका स्वागत है। वॉलेट, समाचार और सहायता के लिए ऐप खोलें, या बैलेंस देखने के लिए H से शुरू होने वाला पता भेजें।|मैंने आपका संदेश मिटा दिया क्योंकि उसमें वॉलेट के शब्द या निजी कुंजी थी। वह वॉलेट अब सुरक्षित नहीं है। नया वॉलेट बनाएँ और भेजना खुलने पर अपने कॉइन उसमें ले जाएँ।|मैं यह पता /balance के लिए याद रखूँगा। मिटाने के लिए /logout भेजें।|पता मिटा दिया गया।
ar|افتح HTMLCOIN|مرحبًا بك في HTMLCOIN. افتح التطبيق للمحفظة والأخبار والدعم، أو أرسل عنوانًا يبدأ بحرف H لرؤية رصيده.|حذفت رسالتك لأنها احتوت على كلمات محفظة أو مفتاح خاص. لم تعد تلك المحفظة آمنة. أنشئ محفظة جديدة وانقل عملاتك إليها عند فتح الإرسال.|سأتذكر هذا العنوان لأمر /balance. أرسل /logout لحذفه.|حُذف العنوان.
fa|باز کردن HTMLCOIN|به HTMLCOIN خوش آمدید. برای کیف پول، خبرها و پشتیبانی برنامه را باز کنید یا آدرسی را که با H شروع می‌شود بفرستید تا موجودی آن را ببینید.|پیام شما را پاک کردم چون کلمات کیف پول یا کلید خصوصی داشت. آن کیف پول دیگر امن نیست. کیف پول جدیدی بسازید و وقتی ارسال باز شد کوین‌ها را به آن منتقل کنید.|این آدرس را برای /balance به خاطر می‌سپارم. برای حذف /logout بفرستید.|آدرس حذف شد.
es|Abrir HTMLCOIN|Te damos la bienvenida a HTMLCOIN. Abre la app para tu monedero, noticias y ayuda, o envíame una dirección que empiece por H para ver su saldo.|Borré tu mensaje porque contenía palabras de un monedero o una clave privada. Ese monedero ya no es seguro. Crea uno nuevo y pasa allí tus monedas cuando se abran los envíos.|Recordaré esta dirección para /balance. Envía /logout para borrarla.|La dirección se ha borrado.
pt|Abrir HTMLCOIN|Boas-vindas à HTMLCOIN. Abra o app para sua carteira, notícias e suporte, ou envie um endereço que comece com H para ver o saldo.|Apaguei sua mensagem porque ela continha palavras de carteira ou uma chave privada. Essa carteira não é mais segura. Crie outra e passe suas moedas para ela quando o envio for aberto.|Vou lembrar deste endereço para /balance. Envie /logout para apagá-lo.|O endereço foi apagado.
fr|Ouvrir HTMLCOIN|Bienvenue sur HTMLCOIN. Ouvrez l'application pour votre portefeuille, les actualités et l'aide, ou envoyez-moi une adresse commençant par H pour voir son solde.|J'ai supprimé votre message car il contenait des mots de portefeuille ou une clé privée. Ce portefeuille n'est plus sûr. Créez-en un nouveau et transférez-y vos pièces quand l'envoi ouvrira.|Je garde cette adresse pour /balance. Envoyez /logout pour la supprimer.|L'adresse a été supprimée.
de|HTMLCOIN öffnen|Willkommen bei HTMLCOIN. Öffne die App für Wallet, Neuigkeiten und Hilfe, oder sende mir eine Adresse, die mit H beginnt, um ihr Guthaben zu sehen.|Ich habe deine Nachricht gelöscht, weil sie Wallet-Wörter oder einen privaten Schlüssel enthielt. Diese Wallet ist nicht mehr sicher. Erstelle eine neue und verschiebe deine Coins dorthin, sobald das Senden öffnet.|Ich merke mir diese Adresse für /balance. Sende /logout, um sie zu löschen.|Die Adresse wurde gelöscht.
nl|HTMLCOIN openen|Welkom bij HTMLCOIN. Open de app voor je wallet, nieuws en hulp, of stuur me een adres dat met H begint om het saldo te zien.|Ik heb je bericht verwijderd omdat er walletwoorden of een privésleutel in stonden. Die wallet is niet meer veilig. Maak een nieuwe en verplaats je munten zodra verzenden open is.|Ik onthoud dit adres voor /balance. Stuur /logout om het te wissen.|Het adres is gewist.
ru|Открыть HTMLCOIN|Добро пожаловать в HTMLCOIN. Откройте приложение, чтобы попасть в кошелёк, новости и поддержку, или пришлите адрес на букву H, чтобы узнать баланс.|Я удалил ваше сообщение: в нём были слова кошелька или приватный ключ. Этот кошелёк больше не безопасен. Создайте новый и переведите туда монеты, когда откроется отправка.|Я запомню этот адрес для /balance. Отправьте /logout, чтобы удалить его.|Адрес удалён.
tr|HTMLCOIN'i aç|HTMLCOIN'e hoş geldin. Cüzdan, haberler ve destek için uygulamayı aç veya bakiyesini görmek için H ile başlayan bir adres gönder.|Mesajını sildim çünkü cüzdan kelimeleri veya özel anahtar içeriyordu. O cüzdan artık güvenli değil. Yeni bir cüzdan oluştur ve gönderim açılınca coinlerini oraya taşı.|Bu adresi /balance için hatırlayacağım. Silmek için /logout gönder.|Adres silindi.
id|Buka HTMLCOIN|Selamat datang di HTMLCOIN. Buka aplikasi untuk dompet, berita, dan bantuan, atau kirim alamat yang diawali H untuk melihat saldonya.|Saya menghapus pesan Anda karena berisi kata dompet atau kunci pribadi. Dompet itu tidak aman lagi. Buat yang baru dan pindahkan koin Anda saat pengiriman dibuka.|Saya akan mengingat alamat ini untuk /balance. Kirim /logout untuk menghapusnya.|Alamat sudah dihapus.
vi|Mở HTMLCOIN|Chào mừng đến với HTMLCOIN. Mở ứng dụng để dùng ví, xem tin và nhận hỗ trợ, hoặc gửi địa chỉ bắt đầu bằng H để xem số dư.|Tôi đã xóa tin nhắn của bạn vì có cụm từ ví hoặc khóa riêng. Ví đó không còn an toàn. Hãy tạo ví mới và chuyển coin sang khi chức năng gửi mở.|Tôi sẽ nhớ địa chỉ này cho lệnh /balance. Gửi /logout để xóa.|Đã xóa địa chỉ.
ko|HTMLCOIN 열기|HTMLCOIN에 오신 것을 환영합니다. 앱에서 지갑, 소식, 지원을 이용하거나 H로 시작하는 주소를 보내 잔액을 확인하세요.|메시지에 지갑 단어나 개인 키가 있어 삭제했습니다. 그 지갑은 더 이상 안전하지 않습니다. 새 지갑을 만들고 전송이 열리면 코인을 옮기세요.|이 주소를 /balance용으로 기억합니다. 지우려면 /logout을 보내세요.|주소를 삭제했습니다.
ja|HTMLCOINを開く|HTMLCOINへようこそ。アプリを開くとウォレット、お知らせ、サポートを使えます。Hで始まるアドレスを送ると残高が分かります。|ウォレットの単語または秘密鍵が含まれていたため、メッセージを削除しました。そのウォレットはもう安全ではありません。新しいものを作り、送金が使えるようになったらコインを移してください。|このアドレスを/balance用に覚えます。消すには/logoutを送ってください。|アドレスを削除しました。
zh|打开 HTMLCOIN|欢迎来到 HTMLCOIN。打开应用可使用钱包、查看消息和获取支持，也可以发送以 H 开头的地址来查询余额。|我已删除你的消息，因为其中含有钱包单词或私钥。那个钱包已不安全。请创建新钱包，并在转账开放后把币转过去。|我会为 /balance 记住此地址。发送 /logout 可将其删除。|地址已删除。`,Te=Object.fromEntries(di.split(`
`).map(a=>{let e=a.split("|");if(e.length!==6)throw new Error("bad line "+e[0]);return[e[0],{open:e[1],hi:e[2],bad:e[3],saved:e[4],forgot:e[5]}]}));var co=process.env.TG_TOKEN||"",gi=process.env.TG_API||"https://api.telegram.org",uo=process.env.HUB_URL||"http://htmlcoin-web:8799",tn=process.env.SITE_URL||"https://htmlcoin.digitalbloomco.us",go=a=>String(a).split(co||"\0").join("***"),Z=(...a)=>console.log(new Date().toISOString(),...a.map(go)),an=a=>new Promise(e=>setTimeout(e,a));async function W(a,e={},t=2e4){let n=await fetch(`${gi}/bot${co}/${a}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout(t)}),o=await n.json();if(!o.ok){let l=new Error(a+": "+o.description);throw l.code=o.error_code,l.wait=o.parameters&&o.parameters.retry_after,l}return o.result}if(process.argv[2]==="check")try{let a=await W("getMe");console.log("OK: bot @"+a.username),process.exit(0)}catch(a){console.log("STOP: Telegram did not accept this token ("+go(a.message)+")"),process.exit(1)}var U=new ci((process.env.DATA_DIR||"/data")+"/bot.db");U.exec("PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY; CREATE TABLE IF NOT EXISTS chats(id INTEGER PRIMARY KEY, address TEXT NOT NULL); CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT NOT NULL); CREATE TABLE IF NOT EXISTS lang(id INTEGER PRIMARY KEY, l TEXT NOT NULL); CREATE TABLE IF NOT EXISTS watch(id INTEGER PRIMARY KEY, k TEXT NOT NULL, last INTEGER NOT NULL DEFAULT 0, t INTEGER NOT NULL DEFAULT 0); CREATE TABLE IF NOT EXISTS won(id INTEGER PRIMARY KEY, r INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS grp(id INTEGER PRIMARY KEY, r INTEGER NOT NULL);");var J=async a=>{let e=await fetch(uo+a,{signal:AbortSignal.timeout(2e4)}),t=await e.json();if(!e.ok)throw new Error(t.error||"hub");return t},An=(a,e)=>new Date(e*1e3).toLocaleDateString(a==="en"?"en-GB":a,{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"long",year:"numeric"}),va=a=>{let e=U.prepare("SELECT l FROM lang WHERE id=?").get(a.chat.id);return e&&ro(e.l)?e.l:"en"},mo=a=>a==="en"?"":"&lang="+a,V=(a,e="/",t)=>({inline_keyboard:[[{text:t||Te[a].open,web_app:{url:tn+e.replace(/^([^#]*)/,"$1?tg=1"+mo(a))}}]]}),so={syncing:"Copying the chain",paused:"Chain is paused",live:"Chain is running",offline:"Node is offline"};async function lo(a){let e=await J("/api/status"),t=[b(a,so[e.state]||so.offline)];return e.height&&t.push(b(a,"{0}% copied. Latest block here: {1}. Connected nodes: {2}.",Math.min(100,e.height/e.target*100).toFixed(1),An(a,e.tipTime),e.peers)),t.join(`
`)}var ho=(a,e)=>e.state==="syncing"&&e.tipTime?b(a,"Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",An(a,e.tipTime)):e.state==="paused"?b(a,"Balance on {0}, the latest block we have.",An(a,e.tipTime)):e.state==="offline"?b(a,"The node is offline, so this may be old."):"";async function po(a,e,t){let n=en(e);if(n.kind!=="key")return[];let o;try{o=await J("/api/tokens/"+n.hash)}catch{return[b(a,"Token balances could not be loaded.")]}let l=o.tokens.filter(c=>c.balance!=="0"),i=c=>Ne(c.balance,c.decimals)+" "+c.symbol+(c.name&&c.name!==c.symbol?" ("+c.name+")":""),r=l.filter(c=>!c.listed).slice(0,30),d=l.filter(c=>c.listed).map(i);return r.length&&d.push("",b(a,"Other tokens, not checked by the team")+":",...r.map(i)),!l.length&&!t&&d.push(b(a,"No HRC20 tokens were found at this address.")),o.complete||d.push("",b(a,"The token search is still running, so some tokens may be missing.")),d}async function fo(a,e){let t=await J("/api/address/"+e),n=[e,"",Ne(t.balance,8)+" HTML"];return t.immature!=="0"&&n.push(b(a,"Still maturing from staking or mining: {0} HTML",Ne(t.immature,8))),[...n,...await po(a,e,!0),"",ho(a,t)].join(`
`).trim()}var mi=async(a,e)=>[e,"",b(a,"HRC20 tokens")+":",...await po(a,e),"",ho(a,await J("/api/status"))].join(`
`).trim();async function hi(a,e,t){let n=await J("/api/hrc20"),o=[...n.tokens,...n.others],l=o.find(c=>c.symbol.toUpperCase()===e.toUpperCase()||c.contract===e.toLowerCase());if(!l)return n.tokens.map(c=>"/token "+c.symbol+"  "+c.name).join(`
`);let i=c=>c===null?"…":c.toLocaleString("en-US"),r=[l.name+" ("+l.symbol+")"+(l.listed?"":"  ⚠️ "+b(a,"Not checked")),b(a,"Contract")+": "+l.contract];l.supply===null?r.push(b(a,"Our node has not reached this token yet.")):r.push(b(a,"Total supply")+": "+Ne(l.supply,l.decimals),...l.holders!==void 0?[b(a,"Holders")+": "+i(l.holders),b(a,"Transfers")+": "+i(l.transfers)]:[b(a,"Wallets that used it")+": "+i(l.wallets)]),r.push(b(a,"No market price"));let d=t&&en(t);if(d&&d.kind==="key"&&l.supply!==null){let c=(await J("/api/tokens/"+d.hash)).tokens.find(g=>g.contract===l.contract);c&&r.push("",b(a,"Your assets")+": "+Ne(c.balance,c.decimals)+" "+c.symbol)}return r.join(`
`)}var bo=[["stats","Statistics"],["login","Connect your wallet"],["balance","HTML and token balances"],["hrc20","All your HRC20 tokens"],["token","Details of one token"],["alltokens","All HRC20 tokens on the chain"],["list","List your token"],["wallet","Show the connected address"],["logout","Disconnect the wallet"],["market","Services, jobs and items for sale"],["alerts","Order alerts"],["spin","Lucky Spin"],["vote","Voting"],["launch","Launchpad"],["stake","Staking"],["card","Digital card"],["pets","Pets"],["language","Language"],["status","Network"],["news","News from the team"],["faq","Help book"],["support","Ask the team"],["app","HTMLCOIN"],["help","?"]],qe=a=>bo.filter(e=>!["app","help"].includes(e[0])).map(([e,t])=>"/"+e+"  "+b(a,t)).join(`
`),ko=(a,e)=>U.prepare("INSERT INTO chats(id,address) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET address=excluded.address").run(a,e),Ce=new Map;async function ya(a,e){for(let[n,o]of Ce)o.chat===e&&Ce.delete(n);if(Ce.size>2e3)throw new Error("too many logins");let t=ui(16).toString("base64url");return Ce.set(t,{chat:e,l:a,t:Date.now()+6e5}),{inline_keyboard:[[{text:b(a,"Connect wallet"),web_app:{url:tn+"/app?tg=1&link="+t+mo(a)+"#wallet"}}]]}}(async function a(){for(let[e,t]of Ce){if(t.t<Date.now()){Ce.delete(e);continue}try{let{address:n}=await J("/api/link/"+e);if(n&&en(n)){Ce.delete(e),ko(t.chat,n);let o=n;try{o=await fo(t.l,n)}catch(l){Z("login",l.message)}await W("sendMessage",{chat_id:t.chat,text:b(t.l,"Wallet connected")+`

`+o+`

`+qe(t.l)})}}catch(n){Z("login",n.message)}}setTimeout(a,Ce.size?2500:1e3).unref()})();var Ha=async(a,e)=>{let t=await fetch(uo+"/api/m/"+a,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout(2e4)}),n=await t.json();if(!t.ok)throw new Error(n.error||"hub");return n},xa=async a=>{let e=U.prepare("SELECT k FROM watch WHERE id=?").get(a);return e?(U.prepare("DELETE FROM watch WHERE id=?").run(a),await Ha("watch-off",{key:e.k}).catch(t=>Z("alerts",t.message)),!0):!1};async function pi(a,e,t){let{key:n}=await Ha("watch-take",{code:t});return n?(await xa(e),U.prepare("INSERT INTO watch(id,k) VALUES(?,?)").run(e,n),b(a,"Order alerts are on. I will write to you when an order changes or a message arrives. Send /alerts to turn them off.")):b(a,'This link has expired. Open "Orders and chats" and try again.')}var Ta=a=>V(a,"/app#orders",b(a,"Orders and chats")),fi=Number(process.env.ALERT_MS)||3e4,bi=a=>a.slice(0,6)+"…"+a.slice(-4);async function ki(){let a=U.prepare("SELECT * FROM grp").all();if(!a.length)return;let e=(await J("/api/m/spin")).past.slice().reverse();for(let t of a)for(let n of e)if(n.id>t.r){U.prepare("UPDATE grp SET r=? WHERE id=?").run(n.id,t.id);try{await W("sendMessage",{chat_id:t.id,text:`🏆 Lucky Spin round ${n.id}
Winner: ${bi(n.players[n.win])}
Players: ${n.players.length}
Free round, no prize.`,reply_markup:{inline_keyboard:[[{text:"Join the next round",url:tn+"/app#spin"}]]}})}catch(o){Z("group",o.message),o.code===403&&U.prepare("DELETE FROM grp WHERE id=?").run(t.id)}}}async function yi(a){let e=(a.text||"").trim().split(/\s+/)[0].toLowerCase();if(e!=="/spin"&&e!=="/spin@"+yo)return;let t=a.chat.id,n=!!(a.sender_chat&&a.sender_chat.id===t);if(!n&&a.from&&(n=["creator","administrator"].includes((await W("getChatMember",{chat_id:t,user_id:a.from.id})).status)),!n)return;let o=U.prepare("SELECT 1 FROM grp WHERE id=?").get(t);if(o)U.prepare("DELETE FROM grp WHERE id=?").run(t);else{let l=(await J("/api/m/spin")).past;U.prepare("INSERT INTO grp VALUES(?,?)").run(t,l.length?l[0].id:0)}await W("sendMessage",{chat_id:t,text:o?"Lucky Spin winner messages are off in this group.":"Lucky Spin winner messages are on in this group. An admin can send /spin again to turn them off."})}var yo="";(async function a(){try{let e=U.prepare("SELECT * FROM watch").all(),t=Math.floor(Date.now()/1e3),n=U.prepare("UPDATE watch SET last=?, t=? WHERE id=? AND k=?");for(let o=0;o<e.length;o+=200){let l=e.slice(o,o+200),{last:i,won:r=[]}=await Ha("watch",{keys:l.map(d=>d.k)});for(let[d,c]of l.entries()){if(i[d]===null){U.prepare("DELETE FROM watch WHERE id=? AND k=?").run(c.id,c.k);continue}let g=va({chat:{id:c.id}}),m=U.prepare("SELECT r FROM won WHERE id=?").get(c.id);if(r[d]&&r[d]>(m?m.r:0)){U.prepare("INSERT INTO won VALUES(?,?) ON CONFLICT(id) DO UPDATE SET r=excluded.r").run(c.id,r[d]);try{await W("sendMessage",{chat_id:c.id,text:"🏆 "+b(g,"You won Lucky Spin round {0}!",r[d])+`
`+b(g,"This was a free round, so there is no prize."),reply_markup:V(g,"/app#spin",b(g,"Lucky Spin"))})}catch(u){Z("won",u.message)}}if(!i[d]){c.t&&n.run(c.last,0,c.id,c.k);continue}if(i[d]<=c.last||t-c.t<600)continue;let s=va({chat:{id:c.id}});try{await W("sendMessage",{chat_id:c.id,text:b(s,"There is news in your HTMLCOIN orders."),reply_markup:Ta(s)}),n.run(i[d],t,c.id,c.k),await an(50)}catch(u){Z("alert",u.message),u.code===403?await xa(c.id):u.wait&&await an(u.wait*1e3)}}}}catch(e){Z("alerts",e.message)}try{await ki()}catch(e){Z("group",e.message)}setTimeout(a,fi).unref()})();var Ca=new Map;setInterval(()=>Ca.clear(),6e4).unref();async function wi(a){let e=(a.text||a.caption||"").trim(),t=a.chat.id;if(!e)return;let n=va(a),o=(c,g)=>W("sendMessage",{chat_id:t,text:c,reply_markup:g,link_preview_options:{is_disabled:!0}});if(io(e)){let c=!0;try{await W("deleteMessage",{chat_id:t,message_id:a.message_id})}catch{c=!1}c&&await o(Te[n].bad);return}if(a.chat.type!=="private")return await yi(a);let l=(Ca.get(t)||0)+1;if(Ca.set(t,l),l>20){l===21&&await o(b(n,"Too many tries. Please wait and try again."));return}let[i,r]=e.split(/\s+/),d=i.startsWith("/")?i.slice(1).split("@")[0].toLowerCase():"";try{if(d==="login")return await o(b(n,'Press the button, open your wallet and tap "Connect to the bot". Your keys stay on your device.'),await ya(n,t));if(d==="start"&&/^n_[0-9a-f]{32}$/.test(r||""))return await o(await pi(n,t,r.slice(2)),Ta(n));if(d==="alerts")return await xa(t)?await o(b(n,"Order alerts are off.")):await o(b(n,"Get order alerts on Telegram"),Ta(n));if(d==="start")return await o(Te[n].hi+`

`+qe(n)+`

`+b(n,"Never send your 12 words, private key or password."),{inline_keyboard:[...V(n).inline_keyboard,...(await ya(n,t)).inline_keyboard]});if(d==="help")return await o(qe(n)+`

`+b(n,"Never send your 12 words, private key or password."),V(n));if(d==="language")return await o("Choose your language",{inline_keyboard:Object.entries(En).reduce((u,[f,y],T)=>(T%3===0&&u.push([]),u[u.length-1].push({text:y,callback_data:"l:"+f}),u),[])});if(d==="stats"){let u=await J("/api/status"),f=await J("/api/hrc20"),y=(v,M)=>V(n,M,b(n,v)).inline_keyboard[0][0],T=v=>v.symbol+"  "+v.name+"  👛 "+(v.holders??v.wallets??"…").toLocaleString("en-US");return await o(["📊 "+b(n,"Statistics"),"",await lo(n),u.height?b(n,"Newest block: {0}",u.height.toLocaleString("en-US")):"","","🪙 "+b(n,"Listed tokens")+": "+f.tokens.length,...f.tokens.slice(0,5).map(T),"",b(n,"All HRC20 tokens on the chain")+": "+(f.tokens.length+f.others.length),...f.others.slice(0,5).map(v=>T(v)+"  ⚠️ "+b(n,"Not checked"))].join(`
`),{inline_keyboard:[[y("Wallet","/app#wallet"),y("HRC20 tokens","/app#tokens")],[y("New token","/app#launch"),y("List your token","/app#list")]]})}if(d==="stake")return await o("🔒 "+b(n,"Staking")+`

`+b(n,"You can stake today with the HTMLCOIN desktop wallet: keep it open and unlocked for staking. Staking from this wallet needs a network update, which we are preparing."),V(n,"/help",b(n,"Help book")));if(d==="app")return await o("HTMLCOIN",V(n));if(d==="status")return await o(await lo(n),V(n,"/app#home"));if(d==="card"||d==="pets")return await o(b(n,d==="card"?"Share your contact details with one link or QR code.":"Keep health records and make a page that helps if a pet gets lost."),V(n,"/app#"+d,b(n,d==="card"?"Digital card":"Pets")));if(d==="market")return await o(b(n,"Services, jobs and items for sale"),V(n,"/app#market",b(n,"Market")));if(d==="spin")return await o(b(n,"The wheel turns when 10 players join, or 10 minutes after the second player."),V(n,"/app#spin",b(n,"Lucky Spin")));if(d==="faq")return await o(b(n,"Help book"),V(n,"/help",b(n,"Help book")));if((d==="vote"||d==="launch")&&!(await J("/api/status")).open[d==="vote"?"dao":"launch"])return await o(b(n,"Coming soon")+`

`+b(n,d==="vote"?"Together with the launchpad we will start a DAO, a decentralised autonomous organisation. The community will decide on HTMLCOIN together.":"We are bringing a launchpad to HTMLCOIN. New HRC20 tokens will start here.")+`

`+b(n,"The opening date will be announced in the news."),V(n,"/app#news",b(n,"News")));if(d==="vote"){let u=(await J("/api/m/dao")).items.filter(f=>f.state==="open").slice(0,5);return await o(u.length?u.map(f=>"• "+f.title+`
`+b(n,"Ends on {0}",An(n,f.ends))).join(`

`):b(n,"No proposals yet."),V(n,"/app#dao",b(n,"Voting")))}if(d==="launch")return await o(b(n,"Make your own HRC20 token after the team has checked your project."),V(n,"/app#launch",b(n,"Launchpad")));if(d==="alltokens"){let u=await J("/api/hrc20"),f=y=>"/token "+y.symbol+"  "+y.name;return await o([b(n,"Listed tokens")+":",...u.tokens.map(f),"",b(n,"All HRC20 tokens on the chain")+" ("+u.others.length+"):",...u.others.slice(0,25).map(f),"","⚠️ "+b(n,"Anyone can make a token with any name. Compare the contract before you trust one.")].join(`
`),V(n,"/app#tokens",b(n,"HRC20 tokens")))}if(d==="list"){let u=await J("/api/hrc20");return u.listing?await o(b(n,"List your token")+`

`+(u.fee==="0"?b(n,"Listing is free. The team checks each token first."):b(n,"Listing fee")+": "+Ne(u.fee,8)+` HTML
`+b(n,"The team checks the token first. You pay the fee only after that.")),V(n,"/app#list",b(n,"List your token"))):await o(b(n,"List your token")+`

`+b(n,"Coming soon"),V(n,"/app#tokens",b(n,"HRC20 tokens")))}if(d==="support")return await o(b(n,"Ask the team"),V(n,"/app#support",b(n,"Support")));if(d==="news"){let u=(await J("/api/desk/news")).news.slice(0,3);return await o(u.length?u.map(f=>b(n,f.title)+`

`+f.body.split(`
`).map(y=>b(n,y)).join(`
`).slice(0,1200)).join(`

———

`):b(n,"No news yet."),V(n,"/app#news",b(n,"News")))}if(d==="logout"||d==="forget")return U.prepare("DELETE FROM chats WHERE id=?").run(t),await o(Te[n].forgot);let c=U.prepare("SELECT address FROM chats WHERE id=?").get(t),g=c&&c.address,m=u=>/^[A-Za-z0-9]{20,64}$/.test(u)&&en(u);if(d==="token")return await o(await hi(n,r||"",g));if(d&&!["balance","hrc20","tokens","wallet"].includes(d))return await o(qe(n));let s=d?(d==="wallet"?null:r)||g:e;if(!s)return await o(b(n,"Send /login first, or send an address that starts with H."),await ya(n,t));if(!m(s))return await o(b(n,"This is not an HTMLCOIN address.")+`

`+qe(n),V(n));if(d==="wallet")return await o(s,V(n,"/app#wallet",b(n,"Wallet")));if(d==="hrc20"||d==="tokens")return await o(await mi(n,s));g||ko(t,s),await o(await fo(n,s)+(g?"":`

`+Te[n].saved),V(n,"/app#wallet",b(n,"Wallet")))}catch(c){Z("message",c.message),await o(b(n,"The node is busy or offline. Try again soon.")).catch(()=>{})}}async function vi(a){let e=String(a.data||"").slice(2),t=a.message&&a.message.chat;await W("answerCallbackQuery",{callback_query_id:a.id}).catch(()=>{}),!(!t||t.type!=="private"||!En[e])&&(U.prepare("INSERT INTO lang VALUES(?,?) ON CONFLICT(id) DO UPDATE SET l=excluded.l").run(t.id,e),await W("sendMessage",{chat_id:t.id,text:qe(e),reply_markup:{inline_keyboard:[[{text:Te[e].open,web_app:{url:tn+"/?tg=1&lang="+e}}]]}}))}async function Ti(){let a=await W("getMe");Z("bot @"+a.username),yo=String(a.username).toLowerCase(),await W("deleteWebhook",{drop_pending_updates:!1}),await W("setChatMenuButton",{menu_button:{type:"web_app",text:"HTMLCOIN",web_app:{url:tn+"/?tg=1"}}}),await W("setMyCommands",{commands:(t=>bo.map(([n,o])=>({command:n,description:n==="help"?b(t,"Start here"):b(t,o)})))("en")});for(let t of Object.keys(Te))if(t!=="en")try{await W("deleteMyCommands",{language_code:t})}catch(n){Z("commands",t,n.message)}}var wo=!1;for(let a of["SIGTERM","SIGINT"])process.on(a,()=>{wo=!0,process.exit(0)});for(;;)try{await Ti();break}catch(a){Z("setup",a.message),a.code===401||a.code===404?(Z("The token was refused. Set it again."),await an(3e5)):await an(1e4)}var Ci=U.prepare("SELECT v FROM kv WHERE k=?"),Hi=U.prepare("INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v"),wa=Number((Ci.get("offset")||{v:0}).v);for(;!wo;)try{let a=await W("getUpdates",{offset:wa,timeout:50,allowed_updates:["message","callback_query"]},65e3);for(let e of a){if(wa=e.update_id+1,Hi.run("offset",String(wa)),e.callback_query)try{await vi(e.callback_query)}catch(t){Z("choice",t.message)}if(e.message)try{await wi(e.message)}catch(t){Z("send",t.message)}}}catch(a){Z("poll",a.message),await an((a.wait||5)*1e3)}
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
