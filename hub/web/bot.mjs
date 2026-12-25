import{DatabaseSync as ai}from"node:sqlite";import{randomBytes as ri}from"node:crypto";function xt(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var tn=t=>t?`"${t}" `:"";function Le(t,e=""){if(typeof t!="number")throw new TypeError(tn(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(tn(e)+"expected integer >= 0, got "+t);return t}function Tt(t,e=""){if(typeof t!="boolean")throw new TypeError(tn(e)+"expected boolean, got type="+typeof t);return t}function Fe(t,e,a=""){if(xt(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Le(e,"length");let n=xt(t),r=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,o=tn(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function Ln(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Ct(t,e){Fe(t,void 0,"output");let a=e.outputLen;if(!(t.length>=a))throw new RangeError('"output" expected length >= '+a)}function Mn(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function Et(t,e,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((h,p)=>n&&p!==void 0||!o(h)||c(h)!==r||l.call(h)!=="Uint8Array"||i.call(h,"length")||i.call(h,"buffer")||i.call(h,"byteOffset")||i.call(h,"byteLength")||h.length>e?t(h,p):a(h,h.length),t))}function pr(t,e,a){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=r=>e(r),a&&Object.assign(t,a),Object.freeze(t)}function Ht(t,e){return pr((n,r)=>{let c=t(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},t,e)}var Ot=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var gr=t=>t/2**32|0,fr=t=>t>>>0;function At(t,e,a,n){let r=gr(a),c=fr(a);t.setUint32(e,n?c:r,n),t.setUint32(e+4,n?r:c,n)}var an=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,a,n,r){Le(e,"blockLen"),Le(a,"outputLen"),Le(n,"padOffset"),Tt(r,"isLE"),this.blockLen=e,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Mn(this.buffer)}update(e){Ln(this),Fe(e);let{view:a,buffer:n,blockLen:r}=this,c=e.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&e.byteLength-i>=r){n.set(c===r?e:e.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Mn(e);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?e:e.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){Ln(this),Ct(e,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),At(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let h=0,p=0;h<l;h++,p+=4){let s=d[h];c?(e[p]=s,e[p+1]=s>>>8,e[p+2]=s>>>16,e[p+3]=s>>>24):(e[p]=s>>>24,e[p+1]=s>>>16,e[p+2]=s>>>8,e[p+3]=s)}}digest(){let{buffer:e,outputLen:a}=this;this.digestInto(e);let n=e.slice(0,a);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return e.destroyed=c,e.finished=r,e.length=n,e.pos=o,o&&e.buffer.set(a),e}clone(){return this._cloneInto()}};function Sn(t,e,a){let n=0;for(let r=2,c=0;c<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=e(r)%1*4294967296|0;t[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return t}var Rn=Sn(new Uint32Array(8),Math.sqrt,-1516613119);var Nt=Sn(new Int32Array(64),Math.cbrt,-366505483),rn=new Int32Array(new ArrayBuffer(64)),zn=!1;function mr(t,e,a){t[e]=a>>>24,t[e+1]=a>>>16,t[e+2]=a>>>8,t[e+3]=a}var br=new Int32Array(8);function It(t,e){let a=t[0],n=t[1],r=t[2],c=t[3],o=t[4],i=t[5],l=t[6],d=t[7],h=0,p=0;for(let s=0;s<64;s+=2){let u=s&15,b=e[u];if(s>=16){let T=e[u+1&15],O=e[u+14&15];b=(b+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[u+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,e[u]=b}h=((d+Nt[s]|0)+b|0)+(l^o&(i^l))|0,h=h+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+h|0,c=r,r=n,n=a,a=h+p|0;let w=s+1&15,v=e[w];if(s>=16){let T=e[w+1&15],O=e[w+14&15];v=(v+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[w+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,e[w]=v}h=((d+Nt[s+1]|0)+v|0)+(l^o&(i^l))|0,h=h+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+h|0,c=r,r=n,n=a,a=h+p|0}t[0]=a+t[0]|0,t[1]=n+t[1]|0,t[2]=r+t[2]|0,t[3]=c+t[3]|0,t[4]=o+t[4]|0,t[5]=i+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function yr(t,e,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,e-i)),d=0;for(;d+4<=l;d+=4){let u=i+d;r[d>>>2]=t[u]<<24|t[u+1]<<16|t[u+2]<<8|t[u+3]}for(let u=d>>>2;u<16;u++)r[u]=0;let h=0,p=24;for(;d<l;d++,p-=8)h|=t[i+d]<<p;e>=i&&l<64&&(r[d>>>2]=h|128<<p);let s=e-i<56;if(s&&(r[15]=e*8),It(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)mr(o,i,c[i>>>2]);return o}function kr(t,e,a,n){let r=!zn,c=r?rn:new Int32Array(16),o=r?br:new Int32Array(8);r&&(zn=!0);try{return yr(t,e,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(zn=!1)}}function wr(t,e){let a=t.outputLen;return Et(t,119,(n,r)=>kr(n,r,e,a))}var jn=class extends an{S;constructor(e,a){super(64,e,8,!1);let n=new Int32Array(8);n.set(a),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,a){for(let n=0;n<16;n++,a+=4)rn[n]=e.getInt32(a,!1);It(this.S,rn)}roundClean(){for(let e=0;e<16;e++)rn[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},Dn=class extends jn{constructor(){super(32,Rn)}};var Bt=wr(Ht(()=>new Dn,Ot(1)),Rn);function Lt(t){for(let e=0;e<t.length;e++){let a=t.charCodeAt(e);if(a>=55296&&a<=56319){if(e+1>=t.length)return!1;let n=t.charCodeAt(++e);if(n<56320||n>57343)return!1}else if(a>=56320&&a<=57343)return!1}return!0}function vr(t){if(typeof t!="string")throw new TypeError("invalid mnemonic type: "+typeof t);if(!Lt(t))throw new TypeError("expected well-formed Unicode string");return t.normalize("NFKD")}function xr(t){let e=vr(t),a=e.split(" ");if(![12,15,18,21,24].includes(a.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:a}}function Tr(t){if(Fe(t),![16,20,24,28,32].includes(t.length))throw new RangeError("invalid entropy length")}var Cr=t=>{let e=8-t.length/4;return Bt(t)[0]>>e<<e};function Er(t){if(!Array.isArray(t)||t.length!==2048||typeof t[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");t.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!Lt(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function Hr(t,e){Er(e);let a=t.length/3*4,n=new Uint8Array(a+1),r=0,c=0,o=0;for(let l of t){let d=e.indexOf(l);if(d===-1)throw new Error("Unknown word: "+l);for(r=r<<11|d,c+=11;c>=8;)c-=8,n[o++]=r>>>c&255;r&=(1<<c)-1}c>0&&(n[o]=r<<8-c);let i=n.subarray(0,a);if(n[a]!==Cr(i))throw new Error("Invalid checksum");return Uint8Array.from(i)}function Or(t,e){let{words:a}=xr(t),n=Hr(a,e);return Tr(n),n}function Mt(t,e){try{Or(t,e)}catch{return!1}return!0}var St=Object.freeze(`abandon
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
`));var Ar=t=>Object.freeze(t());function Nr(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function Ge(t){if(!Nr(t))throw new TypeError("Uint8Array expected")}function jt(t){if(typeof t!="function")throw new TypeError("function expected");return!0}function Dt(t,e){if(typeof e!="string")throw new TypeError(`${t}: string expected`);return!0}function Ir(t,e="number"){if(typeof t!="number")throw new TypeError(`${e}: expected number, got ${typeof t}`);if(!Number.isSafeInteger(t))throw new RangeError(`${e}: expected safe integer, got ${t}`)}function Br(...t){let e=c=>c,a=(c,o)=>i=>c(o(i)),n=t.map(c=>c.encode).reduceRight(a,e),r=t.map(c=>c.decode).reduce(a,e);return{encode:n,decode:r}}function Lr(...t){return Br(...t)}var Rt=(()=>{try{let t=new TextDecoder;return t.decode(Uint8Array.of(65,48,43,127))==="A0+"?t:void 0}catch{return}})(),_n=8192;function Mr(t){let e=t.length;if(Rt!==void 0&&e>=12)return Rt.decode(t);if(e<=_n)return String.fromCharCode.apply(null,t);let a="";for(let n=0;n<e;n+=_n)a+=String.fromCharCode.apply(null,t.subarray(n,n+_n));return a}function Sr(t,e){let a=t.length;if(a>128)throw new Error("alphabet: max 128 letters");let n=new Uint8Array(a),r=new Int8Array(128).fill(-1);for(let c=0;c<a;c++){let o=t.charCodeAt(c);if(t.codePointAt(c)!==o||o>127)throw new Error("alphabet: single-char ASCII letters only");n[c]=o,r[o]=c}if(e!==void 0)for(let c of Object.keys(e)){let o=c.charCodeAt(0),i=r[e[c].charCodeAt(0)];if(c.length!==1||o>127||i===void 0||i===-1)throw new Error(`alphabet: invalid alias ${c}`);r[o]=i}return{encode:c=>{let o=new Uint8Array(c.length);for(let i=0;i<c.length;i++){let l=c[i],d=n[l];if(d===void 0)throw new Error(`alphabet.encode: invalid digit ${l}`);o[i]=d}return Mr(o)},decode:c=>{Dt("decode",c);let o=c.length,i=new Uint8Array(o);for(let l=0;l<o;l++){let d=c.charCodeAt(l),h=d<128?r[d]:-1;if(h===-1)throw new Error(`Unknown letter "${c[l]}". Allowed: ${t}`);i[l]=h}return i}}}function Rr(t,e){if(Ir(t),t<=0)throw new RangeError(`checksum length must be positive: ${t}`);jt(e);let a=e;return{encode(n){Ge(n);let r=a(n).slice(0,t),c=new Uint8Array(n.length+t);return c.set(n),c.set(r,n.length),c},decode(n){Ge(n);let r=n.slice(0,-t),c=n.slice(-t),o=a(r).slice(0,t);for(let i=0;i<t;i++)if(o[i]!==c[i])throw new Error("Invalid checksum");return r}}}var zr=656356768;var zt=65536,jr=2048,Dr=4096,_r=(t,e)=>({encode:a=>{Ge(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=zt)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=Math.ceil(n/2),o=new Uint16Array(c),i=n&1;i&&(o[0]=a[0]);for(let b=i,w=i;b<n;b+=2,w++)o[w]=a[b]<<8|a[b+1];let l=[],d=0;for(;d<c;){let b=0;for(let w=d;w<c;w++){let v=b*65536+o[w],T=Math.floor(v/e);b=v-T*e,o[w]=T,T===0&&w===d&&d++}l.push(b)}let h=l.length-1,p=h*5;for(let b=l[h];p++,!(b<t);b=Math.floor(b/t));let s=new Uint8Array(r+p),u=s.length-1;for(let b=0;b<h;b++){let w=l[b];for(let v=0;v<5;v++)s[u--]=w%t,w=Math.floor(w/t)}for(let b=l[h];u>=r;b=Math.floor(b/t))s[u--]=b%t;return s},decode:a=>{Ge(a);let n=a.length;if(n===0)return new Uint8Array(0);if(n>=zt)throw new Error("invalid length");let r=0;for(;r<n-1&&a[r]===0;)r++;let c=new Uint16Array(Math.ceil(n*6/16)+1),o=0,i=0,l=n%5||5;for(;i<n;){let s=0,u=1;for(let w=i+l;i<w;i++){let v=a[i];if(v>=t)throw new Error(`invalid integer: ${v}`);s=s*t+v,u*=t}l=5;let b=s;for(let w=0;w<o;w++){let v=c[w]*u+b;b=Math.floor(v/65536),c[w]=v-b*65536}for(;b>0;b=Math.floor(b/65536))c[o++]=b%65536}let d=o===0?1:o*2-(c[o-1]<256?1:0),h=new Uint8Array(r+d),p=h.length-1;for(let s=0;s<o;s++){let u=c[s];h[p--]=u&255,p>=r&&(h[p--]=u>>8)}return h}}),Pr=(t,e)=>{let a=Sr(e);return{encode(n){if(Ge(n),n.length>jr)throw new Error("invalid length");return a.encode(t.encode(n))},decode(n){if(Dt("baseN.decode",n),n.length>Dr)throw new Error("invalid length");return t.decode(a.decode(n))}}},qr=_r(58,zr);var Kr=t=>Pr(qr,t),Ur=Ar(()=>Kr("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var _t=t=>{jt(t);let e=t;return Lr(Rr(4,a=>e(e(a))),Ur)};var Vr=t=>t/2**32|0,Fr=t=>t>>>0;function Pt(t,e,a,n){let r=Vr(a),c=Fr(a);t.setUint32(e,n?c:r,n),t.setUint32(e+4,n?r:c,n)}function on(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var Ye=t=>t?`"${t}" `:"";function $(t,e=""){if(typeof t!="number")throw new TypeError(Ye(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(Ye(e)+"expected integer >= 0, got "+t);return t}function sn(t,e="outputLen"){if($(t,e),t>=2**29)throw new RangeError(Ye(e)+"expected fewer than 2^29 bytes");return t}function Kt(t,e=""){if(typeof t!="boolean")throw new TypeError(Ye(e)+"expected boolean, got type="+typeof t);return t}function oe(t,e,a=""){if(on(t)&&(e===void 0||t.length===e))return t;e!==void 0&&$(e,"length");let n=on(t),r=e!==void 0?` of length ${e}`:"",c=n?`length=${t.length}`:`type=${typeof t}`,o=Ye(a)+"expected Uint8Array"+r+", got "+c;throw n?new RangeError(o):new TypeError(o)}function cn(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if($(t.outputLen),$(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function Ee(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function ln(t,e){oe(t,void 0,"output");let a=e.outputLen;if(!(t.length>=a))throw new RangeError('"output" expected length >= '+a)}function $e(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Pn(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var Ut=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Gr=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function dn(t){if(oe(t),Ut)return t.toHex();let e=[],a="";for(let n of t)e.push(Gr[n]),e.length===4096&&(a+=e.join(""),e.length=0);return a+e.join("")}function qt(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function qn(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(Ut)try{return Uint8Array.fromHex(t)}catch(r){throw r instanceof SyntaxError?new RangeError(r.message):r}let e=t.length,a=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(a);for(let r=0,c=0;r<a;r++,c+=2){let o=qt(t.charCodeAt(c)),i=qt(t.charCodeAt(c+1));if(o===void 0||i===void 0){let l=t[c]+t[c+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+c)}n[r]=o*16+i}return n}function Vt(...t){let e=0;for(let n=0;n<t.length;n++){let r=t[n];oe(r),e+=r.length}let a=new Uint8Array(e);for(let n=0,r=0;n<t.length;n++){let c=t[n];a.set(c,r),r+=c.length}return a}function Ft(t,e){try{return sn(t.outputLen),t.update(e).digest()}catch(a){throw t.destroy(),a}}function Gt(t){let e;try{return e=new Uint8Array(sn(t.outputLen)),t.digestInto(e),e}catch(a){throw e&&$e(e),t.destroy(),a}}function un(t,e,a,n=!1){let r=Uint8Array.prototype,c=Object.getPrototypeOf,o=ArrayBuffer.isView,i=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(c(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((h,p)=>n&&p!==void 0||!o(h)||c(h)!==r||l.call(h)!=="Uint8Array"||i.call(h,"length")||i.call(h,"buffer")||i.call(h,"byteOffset")||i.call(h,"byteLength")||h.length>e?t(h,p):a(h,h.length),t))}function Yr(t,e,a){let n=e(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.canXOF=n.canXOF,t.create=r=>e(r),a&&Object.assign(t,a),Object.freeze(t)}function hn(t,e){return Yr((n,r)=>{let c=t(r);try{return c.update(n).digest()}catch(o){throw c.destroy(),o}},t,e)}function Yt(t=32){$(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var $t=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var Me=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,a,n,r){$(e,"blockLen"),$(a,"outputLen"),$(n,"padOffset"),Kt(r,"isLE"),this.blockLen=e,this.outputLen=a,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Pn(this.buffer)}update(e){Ee(this),oe(e);let{view:a,buffer:n,blockLen:r}=this,c=e.length,o=!1;for(let i=0;i<c;){let l=Math.min(r-this.pos,c-i);if(l===r){if(c-i<2*r&&e.byteLength-i>=r){n.set(c===r?e:e.subarray(i,i+r)),this.process(a,0),n.fill(0),i+=r,o=!0;continue}let d=Pn(e);for(;r<=c-i;i+=r)this.process(d,i);o=!0;continue}n.set(i===0&&l===c?e:e.subarray(i,i+l),this.pos),this.pos+=l,i+=l,this.pos===r&&(this.process(a,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){Ee(this),ln(e,this),this.finished=!0;let{buffer:a,view:n,blockLen:r,isLE:c}=this,{pos:o}=this;a[o++]=128,a.fill(0,o),this.padOffset>r-o&&(this.process(n,0),a.fill(0)),Pt(n,r-8,this.length*8,c),this.process(n,0),this.roundClean();let i=this.outputLen,l=i/4,d=this.get();if(i%4||l>d.length)throw new Error("invalid outputLen");for(let h=0,p=0;h<l;h++,p+=4){let s=d[h];c?(e[p]=s,e[p+1]=s>>>8,e[p+2]=s>>>16,e[p+3]=s>>>24):(e[p]=s>>>24,e[p+1]=s>>>16,e[p+2]=s>>>8,e[p+3]=s)}}digest(){let{buffer:e,outputLen:a}=this;this.digestInto(e);let n=e.slice(0,a);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:a,length:n,finished:r,destroyed:c,pos:o}=this;return e.destroyed=c,e.finished=r,e.length=n,e.pos=o,o&&e.buffer.set(a),e}clone(){return this._cloneInto()}};function Kn(t,e,a){let n=0;for(let r=2,c=0;c<t.length;r++){let o=2;for(;r%o;)o++;if(o===r){let i=e(r)%1*4294967296|0;t[c++]=i,n=(n<<5)-n+i|0}}if(n!==a)throw new Error("invalid SHA2 constants");return t}var Un=Kn(new Uint32Array(8),Math.sqrt,-1516613119);var Zt=Kn(new Int32Array(64),Math.cbrt,-366505483),pn=new Int32Array(new ArrayBuffer(64)),Vn=!1;function $r(t,e,a){t[e]=a>>>24,t[e+1]=a>>>16,t[e+2]=a>>>8,t[e+3]=a}var Zr=new Int32Array(8);function Jt(t,e){let a=t[0],n=t[1],r=t[2],c=t[3],o=t[4],i=t[5],l=t[6],d=t[7],h=0,p=0;for(let s=0;s<64;s+=2){let u=s&15,b=e[u];if(s>=16){let T=e[u+1&15],O=e[u+14&15];b=(b+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[u+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,e[u]=b}h=((d+Zt[s]|0)+b|0)+(l^o&(i^l))|0,h=h+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+h|0,c=r,r=n,n=a,a=h+p|0;let w=s+1&15,v=e[w];if(s>=16){let T=e[w+1&15],O=e[w+14&15];v=(v+((T>>>7|T<<25)^(T>>>18|T<<14)^T>>>3)|0)+(e[w+9&15]+((O>>>17|O<<15)^(O>>>19|O<<13)^O>>>10)|0)|0,e[w]=v}h=((d+Zt[s+1]|0)+v|0)+(l^o&(i^l))|0,h=h+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,p=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&n^r&(a^n))|0,d=l,l=i,i=o,o=c+h|0,c=r,r=n,n=a,a=h+p|0}t[0]=a+t[0]|0,t[1]=n+t[1]|0,t[2]=r+t[2]|0,t[3]=c+t[3]|0,t[4]=o+t[4]|0,t[5]=i+t[5]|0,t[6]=l+t[6]|0,t[7]=d+t[7]|0}function Jr(t,e,a,n,r,c){c.set(a);for(let i=0;;i+=64){let l=Math.min(64,Math.max(0,e-i)),d=0;for(;d+4<=l;d+=4){let u=i+d;r[d>>>2]=t[u]<<24|t[u+1]<<16|t[u+2]<<8|t[u+3]}for(let u=d>>>2;u<16;u++)r[u]=0;let h=0,p=24;for(;d<l;d++,p-=8)h|=t[i+d]<<p;e>=i&&l<64&&(r[d>>>2]=h|128<<p);let s=e-i<56;if(s&&(r[15]=e*8),Jt(c,r),s)break}let o=new Uint8Array(n);for(let i=0;i<n;i+=4)$r(o,i,c[i>>>2]);return o}function Xr(t,e,a,n){let r=!Vn,c=r?pn:new Int32Array(16),o=r?Zr:new Int32Array(8);r&&(Vn=!0);try{return Jr(t,e,a,n,c,o)}finally{for(let i=0;i<16;i++)c[i]=0;for(let i=0;i<8;i++)o[i]=0;r&&(Vn=!1)}}function Wr(t,e){let a=t.outputLen;return un(t,119,(n,r)=>Xr(n,r,e,a))}var Fn=class extends Me{S;constructor(e,a){super(64,e,8,!1);let n=new Int32Array(8);n.set(a),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,a){for(let n=0;n<16;n++,a+=4)pn[n]=e.getInt32(a,!1);Jt(this.S,pn)}roundClean(){for(let e=0;e<16;e++)pn[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},Gn=class extends Fn{constructor(){super(32,Un)}};var Ze=Wr(hn(()=>new Gn,$t(1)),Un);function fn(t,e,a=()=>{}){if(!Array.isArray(t))throw new TypeError(`"${e}" expected array, got type=${typeof t}`);for(let n=0;n<t.length;n++)a(t[n],`${e}[${n}]`);return t}var U=(t,e,a)=>oe(t,e,a),ye=$;function Qt(t,e=""){if(typeof t!="string"){let a=e&&`"${e}" `;throw new TypeError(a+"expected string, got type="+typeof t)}return t}function me(t,e="object"){if(t===null||typeof t!="object"||Array.isArray(t)||ArrayBuffer.isView(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`);return t}var Xt=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function P(t,e){let a=t;if(Xt(a,e))return t[e];if(e in a){for(let n=Object.getPrototypeOf(a);n!==null;n=Object.getPrototypeOf(n))if(Xt(n,e)){if(n===Object.prototype)return;throw new TypeError(`param "${String(e)}" is invalid: expected own property`)}}}function He(t,e){if(typeof t!="function")throw new TypeError(`"${e}" is invalid: expected function, got ${typeof t}`);return t}var Yn=dn,ue=(...t)=>Vt(...t),mn=t=>qn(t),Se=on,bn=t=>Yt(t),gn=BigInt(0),Wt=BigInt(1),Qr=t=>t?`"${t}" `:"";function Z(t,e=""){if(typeof t!="boolean")throw new TypeError(Qr(e)+"expected boolean, got type="+typeof t);return t}function yn(t){if(typeof t=="bigint"){if(!be(t))throw new RangeError("positive bigint expected, got "+t)}else ye(t);return t}function Je(t,e=""){if(typeof t!="number"){let a=e&&`"${e}" `;throw new TypeError(a+"expected number, got type="+typeof t)}if(!Number.isSafeInteger(t)){let a=e&&`"${e}" `;throw new RangeError(a+"expected safe integer, got "+t)}}function Xe(t){let e=yn(t).toString(16);return e.length&1?"0"+e:e}function ea(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);return t===""?gn:BigInt("0x"+t)}function ie(t){return ea(dn(t))}function $n(t){return ea(dn(eo(oe(t)).reverse()))}function kn(t,e){if($(e),e===0)throw new Error("zero output length is invalid");t=yn(t);let a=e*2,n=t.toString(16);if(n.length>a)throw new RangeError("number is too large");return qn(n.padStart(a,"0"))}function Zn(t,e){return kn(t,e).reverse()}function eo(t){return Uint8Array.from(U(t))}function be(t){return typeof t=="bigint"&&gn<=t}function Jn(t,e,a){return be(t)&&be(e)&&be(a)&&e<=t&&t<a}function Xn(t,e,a,n){if(!Jn(e,a,n))throw new RangeError("expected valid "+t+": "+a+" <= n < "+n+", got "+e)}function Re(t){if(t<gn)throw new Error("expected non-negative bigint, got "+t);return t===gn?0:t.toString(2).length}var We=t=>(ye(t,"n"),(Wt<<BigInt(t))-Wt);function na(t,e,a){if($(t,"hashLen"),$(e,"qByteLen"),typeof a!="function")throw new TypeError("hmacFn must be a function");let n=v=>new Uint8Array(v),r=Uint8Array.of(),c=Uint8Array.of(0),o=Uint8Array.of(1),i=1e3,l=n(t),d=n(t),h=0,p=()=>{l.fill(1),d.fill(0),h=0},s=(...v)=>a(d,ue(l,...v)),u=(v=r)=>{d=s(c,v),l=s(),v.length!==0&&(d=s(o,v),l=s())},b=()=>{if(h++>=i)throw new Error("drbg: tried max amount of iterations");let v=0,T=[];for(;v<e;){l=s();let O=l.slice();T.push(O),v+=l.length}return ue(...T)};return(v,T)=>{p(),u(v);let O;for(;(O=T(b()))===void 0;)u();return p(),O}}function ne(t,e={},a={},n="object"){me(t,n),me(e,"fields"),me(a,"optFields");function r(o,i,l){let d=n==="object"?`param "${String(o)}"`:`"${n}.${String(o)}"`,h;if(!l&&i==="function")h=t[o];else try{h=P(t,o)}catch{throw new TypeError(`${d} is invalid: expected own property`)}if(l&&h===void 0)return;let p=typeof h;if(p!==i||h===null)throw new TypeError(`${d} is invalid: expected ${i}, got ${p}`)}let c=(o,i)=>Object.entries(o).forEach(([l,d])=>r(l,d,i));c(e,!1),c(a,!0)}var V=BigInt(0),z=BigInt(1),ke=BigInt(2),oa=BigInt(3),Wn=BigInt(4),ia=BigInt(5),no=BigInt(7),sa=BigInt(8),to=BigInt(9),ao=BigInt(15),ca=BigInt(16),ro=BigInt("0x10000000000000000");function J(t,e){if(e<=V)throw new Error("mod: expected positive modulus, got "+e);let a=t%e;return a>=V?a:e+a}function la(t,e,a){if(a<=z)throw new Error("pow: expected modulus > 1, got "+a);if(typeof e!="bigint")throw new TypeError("invalid exponent: expected bigint, got "+typeof e);if(e<V)throw new Error("invalid exponent, negatives unsupported");if(e===V)return z;if(e===z)return t;let n=t%a;if(n<V&&(n+=a),e<ro){let i=z;for(;e>V;)e&z&&(i=i*n%a),n=n*n%a,e>>=z;return i}let r=[];for(;e>V;)r.push(Number(e&ao)),e>>=Wn;let c=new Array(16);c[0]=z,c[1]=n;for(let i=2;i<16;i++)c[i]=c[i-1]*n%a;let o=c[r[r.length-1]];for(let i=r.length-2;i>=0;i--){o=o*o%a,o=o*o%a,o=o*o%a,o=o*o%a;let l=r[i];l!==0&&(o=o*c[l]%a)}return o}function X(t,e,a){if(a<=z)throw new Error("pow2: expected modulus > 1, got "+a);if(e<V)throw new Error("pow2: expected non-negative exponent, got "+e);let n=t;for(;e-- >V;)n*=n,n%=a;return n}function ta(t,e){if(t===V)throw new Error("invert: expected non-zero number");if(e<=z)throw new Error("invert: expected modulus > 1, got "+e);let a=J(t,e),n=e,r=V,c=z;for(;a!==V;){let i=n/a,l=n-a*i,d=r-c*i;n=a,a=l,r=c,c=d}if(n!==z)throw new Error("invert: does not exist");return J(r,e)}function da(t,e){if(e<=z)throw new Error("invertCt: expected prime modulus > 1, got "+e);let a=J(t,e);if(a===V)throw new Error("invertCt: expected non-zero number");let n=la(a,e-ke,e);if(J(a*n,e)!==z)throw new Error("invertCt: does not exist");return n}function Qn(t,e,a){let n=t;if(!n.eql(n.sqr(e),a))throw new Error("Cannot find square root")}function et(t,e){if((t&z)===V)throw new Error(e+": expected odd modulus, got "+t)}function ua(t,e){let a=t,n=(a.ORDER+z)/Wn,r=a.pow(e,n);return Qn(a,r,e),r}function oo(t,e){let a=t,n=(a.ORDER-ia)/sa,r=a.mul(e,ke),c=a.pow(r,n),o=a.mul(e,c),i=a.mul(a.mul(o,ke),c),l=a.mul(o,a.sub(i,a.ONE));return Qn(a,l,e),l}function io(t){let e=je(t),a=ha(t),n=a(e,e.neg(e.ONE)),r=a(e,n),c=a(e,e.neg(n)),o=(t+no)/ca;return((i,l)=>{let d=i,h=d.pow(l,o),p=d.mul(h,n),s=d.mul(h,r),u=d.mul(h,c),b=d.eql(d.sqr(p),l),w=d.eql(d.sqr(s),l);h=d.cmov(h,p,b),p=d.cmov(u,s,w);let v=d.eql(d.sqr(p),l),T=d.cmov(h,p,v);return Qn(d,T,l),T})}function ha(t){if(t<oa)throw new Error("sqrt is not defined for small field");et(t,"tonelliShanks");let e=t-z,a=0;for(;e%ke===V;)e/=ke,a++;let n=ke,r=je(t);for(;aa(r,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(a===1)return ua;let c=r.pow(n,e),o=(e+z)/ke;return function(l,d){let h=l;if(h.is0(d))return d;if(aa(h,d)!==1)throw new Error("Cannot find square root");let p=a,s=h.mul(h.ONE,c),u=h.pow(d,e),b=h.pow(d,o);for(;!h.eql(u,h.ONE);){if(h.is0(u))throw new Error("Cannot find square root: probably non-prime P");let w=1,v=h.sqr(u);for(;!h.eql(v,h.ONE);)if(w++,v=h.sqr(v),w===p)throw new Error("Cannot find square root");let T=z<<BigInt(p-w-1),O=h.pow(s,T);p=w,s=h.sqr(O),u=h.mul(u,s),b=h.mul(b,O)}return b}}function so(t){return et(t,"Fp.sqrt"),t%Wn===oa?ua:t%sa===ia?oo:t%ca===to?io(t):ha(t)}var co=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function ze(t){if(me(t,"field"),typeof t.ORDER!="bigint")throw new TypeError('param "ORDER" is invalid: expected bigint, got '+typeof t.ORDER);Je(t.BYTES,"BYTES"),Je(t.BITS,"BITS");for(let e of co)He(t[e],"field."+e);if(t.BYTES<1||t.BITS<1)throw new Error("invalid field: expected BYTES/BITS > 0");if(t.ORDER<=z)throw new Error("invalid field: expected ORDER > 1, got "+t.ORDER);return t}function nt(t,e,a=!1){ze(t),fn(e,"nums"),Z(a,"passZero");let n=t,r=new Array(e.length).fill(a?n.ZERO:void 0),c=e.reduce((i,l,d)=>n.is0(l)?i:(r[d]=i,n.mul(i,l)),n.ONE),o=n.inv(c);return e.reduceRight((i,l,d)=>n.is0(l)?i:(r[d]=n.mul(i,r[d]),n.mul(i,l)),o),r}function aa(t,e){ze(t);let a=t;et(a.ORDER,"FpLegendre");let n=(a.ORDER-z)/ke,r=a.pow(e,n),c=a.eql(r,a.ONE),o=a.eql(r,a.ZERO),i=a.eql(r,a.neg(a.ONE));if(!c&&!o&&!i)throw new Error("invalid Legendre symbol result");return c?1:o?0:-1}function lo(t,e){if(e!==void 0&&ye(e),t<=V)throw new Error("invalid n length: expected positive n, got "+t);if(e!==void 0&&e<1)throw new Error("invalid n length: expected positive bit length, got "+e);let a=Re(t);if(e!==void 0&&e<a)throw new Error(`invalid n length: expected nBitLength (${e}) >= bitLen(n) (${a})`);let n=e!==void 0?e:a,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}var ra=new WeakMap,wn=class{ORDER;BITS;BYTES;isLE;ZERO=V;ONE=z;_lengths;_mod;constructor(e,a={}){if(e<=z)throw new Error("invalid field: expected ORDER > 1, got "+e);let n;this.isLE=!1,ne(a,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let r=P(a,"BITS"),c=P(a,"sqrt"),o=P(a,"isLE"),i=P(a,"allowedLengths"),l=P(a,"modFromBytes");typeof r=="number"&&(n=r),typeof c=="function"&&Object.defineProperty(this,"sqrt",{value:c,enumerable:!0}),typeof o=="boolean"&&(this.isLE=o),i&&(this._lengths=Object.freeze(i.slice())),typeof l=="boolean"&&(this._mod=l);let{nBitLength:d,nByteLength:h}=lo(e,n);if(h>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=d,this.BYTES=h,Object.freeze(this)}create(e){return J(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new TypeError("invalid field element: expected bigint, got "+typeof e);return V<=e&&e<this.ORDER}is0(e){return e===V}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&z)===z}neg(e){return J(-e,this.ORDER)}eql(e,a){return e===a}sqr(e){return J(e*e,this.ORDER)}add(e,a){return J(e+a,this.ORDER)}sub(e,a){return J(e-a,this.ORDER)}mul(e,a){return J(e*a,this.ORDER)}pow(e,a){return la(e,a,this.ORDER)}div(e,a){return J(e*ta(a,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,a){return e+a}subN(e,a){return e-a}mulN(e,a){return e*a}inv(e){return ta(e,this.ORDER)}sqrt(e){let a=ra.get(this);return a||ra.set(this,a=so(this.ORDER)),a(this,e)}toBytes(e){return this.isLE?Zn(e,this.BYTES):kn(e,this.BYTES)}fromBytes(e,a=!1){U(e),Z(a,"skipValidation");let{_lengths:n,BYTES:r,isLE:c,ORDER:o,_mod:i}=this;if(n){if(e.length<1||!n.includes(e.length)||e.length>r)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let d=new Uint8Array(r);d.set(e,c?0:d.length-e.length),e=d}if(e.length!==r)throw new Error("Field.fromBytes: expected "+r+" bytes, got "+e.length);let l=c?$n(e):ie(e);if(i&&(l=J(l,o)),!a&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return nt(this,e,!0)}cmov(e,a,n){return Z(n,"condition"),n?a:e}};function je(t,e={}){return Object.freeze(wn.prototype),new wn(t,e)}function pa(t){if(typeof t!="bigint")throw new Error("field order must be bigint");if(t<=z)throw new Error("field order must be greater than 1");let e=Re(t-z);return Math.ceil(e/8)}function vn(t){let e=pa(t);return e+Math.ceil(e/2)}function xn(t,e,a=!1){U(t),Z(a,"isLE");let n=t.length,r=pa(e),c=Math.max(vn(e),16);if(n<c||n>1024)throw new Error("expected "+c+"-1024 bytes of input, got "+n);let o=a?$n(t):ie(t),i=J(o,e-z)+z;return a?Zn(i,r):kn(i,r)}var rt=BigInt(0),Qe=BigInt(1),uo=BigInt(4),tt=16,ga=128,ho=5,fa=2**31;function De(t){let e=t;if(typeof e!="function")throw new TypeError('"Point" expected constructor, got type='+typeof t);He(e.fromAffine,"Point.fromAffine"),He(e.fromBytes,"Point.fromBytes"),He(e.fromHex,"Point.fromHex"),me(e.BASE,"Point.BASE"),me(e.ZERO,"Point.ZERO"),ze(e.Fp),ze(e.Fn)}function ba(t,e){De(t),ya(e,t);let a=nt(t.Fp,e.map(n=>n.Z));return e.map((n,r)=>t.fromAffine(n.toAffine(a[r])))}function po(t,e,a=1){if(ye(t,"windowSize"),t<a||t>e)throw new RangeError("invalid window size, expected ["+a+".."+e+"], got W="+t)}function go(t,e){let a=t*(4*e+128);if(a>fa)throw new RangeError("invalid window size: table would need ~"+Math.ceil(a/2**20)+" MiB, max "+fa/2**20+" MiB")}function ot(t,e){if(t!==void 0){He(t,"randomBytes");try{let a=t(e);if(!Se(a)||a.length!==e)return}catch{return}return t}}function ya(t,e){fn(t,"points"),t.forEach((a,n)=>{if(!(a instanceof e))throw new Error("invalid point at index "+n)})}function fo(t,e,a){if(!Array.isArray(t))throw new Error("array of scalars expected");t.forEach((n,r)=>{if(!(a===void 0?e.isValid(n):be(n)&&n<a))throw new Error("invalid scalar at index "+r)})}var ka=new WeakMap;function at(t){return ka.get(t)||1}function mo(t,e){let a=t.double(),n=[t];for(let r=1;r<e;r++)n.push(n[r-1].add(a));return n}function bo(t,e){let a=2**e,n=a/2,r=BigInt(a-1),c=[];for(;t>rt;){let o=0;t&Qe&&(o=Number(t&r),o>=n&&(o-=a),t-=BigInt(o)),c.push(o),t>>=Qe}return c}function yo(t,e,a){let n=2**e,r=n/2,c=BigInt(n-1),o=BigInt(e),i=[];for(let l=0;l<a;l++){let d=Number(t&c);t>>=o,d>r&&(d-=n,t+=Qe),i.push(d)}if(t!==rt)throw new Error("invalid wnaf");return i}function ko(t,e,a){let n=0;for(let c of a)n=Math.max(n,c.length);let r=t;for(let c=n-1;c>=0;c--){c!==n-1&&(r=r.double());for(let o=0;o<a.length;o++){let i=a[o][c];if(i){let l=e[o][Math.abs(i)-1>>1];r=r.add(i<0?l.negate():l)}}}return r}var Tn=class{Point;BASE;ZERO;randomBytes;wnafPrecomputes=new WeakMap;baseCanBeBlinded;bits;constructor(e,a){De(e),this.randomBytes=ot(a,tt),this.Point=e,this.BASE=e.BASE,this.ZERO=e.ZERO,this.bits=e.Fn.BITS}buildWnafTable(e,a,n){let r=Math.ceil(n/a)+1,c=2**(a-1),o=[],i=e;for(let l=0;l<r;l++){let d=i;for(let h=0;h<c;h++)o.push(d),d=d.add(i);i=o[o.length-1].double()}return{W:a,bits:n,windows:r,comp:o}}wnafCachedCT(e,a){let{W:n,windows:r,comp:c}=e,o=2**(n-1),i=yo(a,n,r),l=this.ZERO,d=this.BASE;for(let h=0;h<r;h++){let p=i[h],s=h*o,u=Math.abs(p)-1,b=c[s];for(let v=1;v<o;v++)b=v===u?c[s+v]:b;let w=b.negate();p===0?d=d.add(c[s]):l=l.add(p<0?w:b)}return{p:l,f:d}}getWnafPrecomputes(e,a,n,r){let c=this.wnafPrecomputes.get(a),o=c?.find(i=>i.W===e&&i.bits===n);return o||(o=this.buildWnafTable(a,e,n),typeof r=="function"&&(o={...o,comp:r(o.comp)}),c||(c=[],this.wnafPrecomputes.set(a,c)),c.push(o)),o}assertPoint(e){if(!(e instanceof this.Point))throw new TypeError('"point" expected Point instance, got type='+typeof e)}validateMulInput(e,a){if(this.assertPoint(e),!Jn(a,Qe,this.Point.Fn.ORDER))throw new Error("invalid scalar")}runCT(e,a,n,r){let c=at(e);return c===1?this.fixedWindowCT(e,a,n):this.wnafCachedCT(this.getWnafPrecomputes(c,e,n,r),a)}mulCT(e,a,n){return this.validateMulInput(e,a),this.runCT(e,a,this.bits,n)}mulCTBlinded(e,a,n){if(this.validateMulInput(e,a),this.randomBytes===void 0)throw new Error("randomBytes is required for scalar blinding");let r=this.Point.Fn.BITS+ga,c=this.randomBytes(tt);if(!Se(c)||c.length!==tt)throw new Error("randomBytes returned invalid byte array");c[0]=c[0]&63|128;let o=a+ie(c)*this.Point.Fn.ORDER;return this.runCT(e,o,r,n)}fixedWindowCT(e,a,n){let r=ho,c=1<<r,o=We(r),i=new Array(c);i[0]=this.ZERO;for(let h=1;h<c;h++)i[h]=i[h-1].add(e);let l=Math.ceil(n/r),d=this.ZERO;for(let h=l-1;h>=0;h--){if(h!==l-1)for(let u=0;u<r;u++)d=d.double();let p=Number(a>>BigInt(h*r)&o),s=i[0];for(let u=1;u<c;u++)s=u===p?i[u]:s;d=d.add(s)}return{p:d,f:d}}shouldBlind(e,a){return this.randomBytes===void 0?!1:a===Qe?!0:e!==this.BASE?!1:(this.baseCanBeBlinded===void 0&&(this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0()),this.baseCanBeBlinded)}mulSecret(e,a,n,r){return this.shouldBlind(e,n)?this.mulCTBlinded(e,a,r):this.mulCT(e,a,r)}mulUnsafe(e,a,n){if(this.assertPoint(e),!be(a))throw new Error("invalid scalar");let r=at(e);if(r===1||a>=this.Point.Fn.ORDER)return Cn(this.Point,[e],[a],!0);let c=this.getWnafPrecomputes(r,e,this.bits,n);return this.wnafCachedCT(c,a).p}setWindowSize(e,a){this.assertPoint(e),po(a,this.bits);let n=Math.ceil((this.bits+ga)/a)+1;go(n*2**(a-1),this.Point.Fp.BYTES),ka.set(e,a),this.wnafPrecomputes.delete(e)}hasWindowSize(e){return at(e)!==1}};function Cn(t,e,a,n=!1){if(De(t),ya(e,t),Z(n,"allowOversized"),fo(a,t.Fn,n?t.Fn.ORDER**uo:void 0),e.length!==a.length)throw new Error("arrays of points and scalars must have equal length");let r=e.map(o=>mo(o,4)),c=a.map(o=>bo(o,4));return ko(t.ZERO,r,c)}function ma(t,e,a){if(e){if(e.ORDER!==t)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return ze(e),e}else return je(t,{isLE:a})}function wa(t,e,a={},n){if(t!=="weierstrass"&&t!=="edwards")throw new Error('expected curve type "weierstrass" or "edwards"');if(n===void 0&&(n=t==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${t} CURVE object`);ne(a);let r=t==="weierstrass"?"b":"d",c={};for(let l of["p","n","h","Gx","Gy","a",r]){let d=P(e,l);d!==void 0&&(c[l]=d)}for(let l of["p","n","h"]){let d=c[l];if(!(be(d)&&d!==rt))throw new Error(`CURVE.${l} must be positive bigint`)}let o=ma(c.p,P(a,"Fp"),n),i=ma(c.n,P(a,"Fn"),n);for(let l of["Gx","Gy","a",r])if(!o.isValid(c[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze({...e,...c}),{CURVE:e,Fp:o,Fn:i}}function va(t,e){return function(n){let r=t(n);return{secretKey:r,publicKey:e(r)}}}var En=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,a){if(cn(e),oe(a,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),c,o;try{if(a.length>n){let i=e.create();try{c=new Uint8Array(sn(i.outputLen)),i.update(a).digestInto(c)}finally{i.destroy()}}r.set(c??a);for(let i=0;i<r.length;i++)r[i]^=54;this.iHash.update(r),this.oHash=o=e.create();for(let i=0;i<r.length;i++)r[i]^=106;o.update(r)}catch(i){throw this.iHash.destroy(),o?.destroy(),i}finally{$e(r),c&&$e(c)}}update(e){return Ee(this),this.iHash.update(e),this}digestInto(e){Ee(this),ln(e,this),this.finished=!0;let a=e.subarray(0,this.outputLen);this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){return Ee(this),Gt(this)}_cloneInto(e){let a=e;e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:n,iHash:r,finished:c,destroyed:o,blockLen:i,outputLen:l,canXOF:d}=this;return e=e,e.finished=c,e.destroyed=o,e.blockLen=i,e.outputLen=l,e.canXOF=d,e.oHash=n._cloneInto(a?.oHash),e.iHash=r._cloneInto(a?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},xa=(()=>{let t=((e,a,n)=>Ft(new En(e,a),n));return t.create=(e,a)=>new En(e,a),t})();var wo=BigInt(0),it=class extends Error{constructor(e=""){super(e)}},he={Err:it,_tlv:{encode:(t,e)=>{let{Err:a}=he;if(Je(t,"tag"),t<0||t>255)throw new a("tlv.encode: wrong tag");if(Qt(e,"data"),e.length&1)throw new a("tlv.encode: unpadded data");let n=e.length/2,r=Xe(n);if(r.length/2&128)throw new a("tlv.encode: long form length too big");let c=n>127?Xe(r.length/2|128):"";return Xe(t)+c+r+e},decode(t,e){let{Err:a}=he;e=U(e,void 0,"DER data");let n=0;if(t<0||t>255)throw new a("tlv.decode: wrong tag");if(e.length<2||e[n++]!==t)throw new a("tlv.decode: wrong tlv");let r=e[n++],c=!!(r&128),o=0;if(!c)o=r;else{let l=r&127;if(!l)throw new a("tlv.decode(long): indefinite length not supported");if(l>4)throw new a("tlv.decode(long): byte length is too big");let d=e.subarray(n,n+l);if(d.length!==l)throw new a("tlv.decode: length bytes not complete");if(d[0]===0)throw new a("tlv.decode(long): zero leftmost byte");for(let h of d)o=o<<8|h;if(n+=l,o<128)throw new a("tlv.decode(long): not minimal encoding")}let i=e.subarray(n,n+o);if(i.length!==o)throw new a("tlv.decode: wrong value length");return{v:i,l:e.subarray(n+o)}}},_int:{encode(t){let{Err:e}=he;if(yn(t),t<wo)throw new e("integer: negative integers are not allowed");let a=Xe(t);if(Number.parseInt(a[0],16)&8&&(a="00"+a),a.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return a},decode(t){let{Err:e}=he;if(t.length<1)throw new e("invalid signature integer: empty");if(t[0]&128)throw new e("invalid signature integer: negative");if(t.length>1&&t[0]===0&&!(t[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return ie(t)}},toSig(t,e){let{Err:a,_int:n,_tlv:r}=he;if(e!==void 0&&(ye(e,"maxScalarBytes"),e<1))throw new a("invalid signature: maxScalarBytes must be positive");let c=U(t,void 0,"signature"),{v:o,l:i}=r.decode(48,c);if(i.length)throw new a("invalid signature: left bytes after parsing");let{v:l,l:d}=r.decode(2,o),{v:h,l:p}=r.decode(2,d);if(p.length)throw new a("invalid signature: left bytes after parsing");if(e!==void 0&&(l.length>e||h.length>e))throw new a("invalid signature: integer too large");return{r:n.decode(l),s:n.decode(h)}},hexFromSig(t){let{_tlv:e,_int:a}=he;ne(t,{r:"bigint",s:"bigint"},{},"sig");let n=e.encode(2,a.encode(t.r)),r=e.encode(2,a.encode(t.s)),c=n+r;return e.encode(48,c)}},Hn=(Object.freeze(he._tlv),Object.freeze(he._int),Object.freeze(he));var Ta=(t,e)=>(t+(t>=0?e:-e)/Ca)/e;function vo(t,e,a){Xn("scalar",t,pe,a);let[[n,r],[c,o]]=e,i=Ta(o*t,a),l=Ta(-r*t,a),d=t-i*n-l*c,h=-i*r-l*o,p=d<pe,s=h<pe;p&&(d=-d),s&&(h=-h);let u=We(Math.ceil(Re(a)/2))+Oe;if(d<pe||d>=u||h<pe||h>=u)throw new Error("splitScalar (endomorphism): failed for k");return{k1neg:p,k1:d,k2neg:s,k2:h}}function ct(t){if(typeof t!="string")throw new TypeError("Signature format must be a string, got type="+typeof t);if(!["compact","recovered","der"].includes(t))throw new RangeError('Signature format must be "compact", "recovered", or "der"');return t}function st(t,e){ne(t);let a={};for(let n of Object.keys(e)){let r=P(t,n);a[n]=r===void 0?e[n]:r}return Z(a.lowS,"lowS"),Z(a.prehash,"prehash"),a.format!==void 0&&ct(a.format),a}var pe=BigInt(0),Oe=BigInt(1),Ca=BigInt(2),On=BigInt(3),xo=BigInt(4);function Ea(t,e={}){let a=wa("weierstrass",t,e),n=a.Fp,r=a.Fn,c=a.CURVE,{h:o,n:i}=c;ne(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let l=P(e,"endo"),d=P(e,"allowInfinityPoint"),h=P(e,"clearCofactor"),p=P(e,"isTorsionFree"),s=P(e,"fromBytes"),u=P(e,"toBytes"),b=P(e,"randomBytes")??bn,w;if(l){let y=P(l,"beta"),g=P(l,"basises");if(!n.is0(c.a)||typeof y!="bigint"||!Array.isArray(g))throw new Error('invalid endo: expected "beta": bigint and "basises": array');w={beta:y,basises:g.map(f=>[...f])}}let v=Oa(n,r);function T(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function O(y,g,f){if(g.is0()){if(!d)throw new RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:m,y:k}=g.toAffine(),x=n.toBytes(m);if(Z(f,"isCompressed"),f){T();let C=!n.isOdd(k);return ue(Ha(C),x)}else return ue(Uint8Array.of(4),x,n.toBytes(k))}function ce(y){U(y,void 0,"Point");let{publicKey:g,publicKeyUncompressed:f}=v,m=y.length,k=y[0],x=y.subarray(1);if(d&&m===1&&k===0)return{x:n.ZERO,y:n.ZERO};if(m===g&&(k===2||k===3)){let C=n.fromBytes(x);if(!n.isValid(C))throw new RangeError("bad point: is not on curve, wrong x");let A=G(C),E;try{E=n.sqrt(A)}catch(I){let D=I instanceof Error?": "+I.message:"";throw new RangeError("bad point: is not on curve, sqrt error"+D)}if(n.is0(E))throw new RangeError("bad point: y=0");T();let R=n.isOdd(E);return(k&1)===1!==R&&(E=n.neg(E)),{x:C,y:E}}else if(m===f&&k===4){let C=n.BYTES,A=n.fromBytes(x.subarray(0,C)),E=n.fromBytes(x.subarray(C,C*2));if(!Ke(A,E))throw new RangeError("bad point: is not on curve");if(n.is0(E))throw new RangeError("bad point: y=0");return{x:A,y:E}}else throw new RangeError(`bad point: got length ${m}, expected compressed=${g} or uncompressed=${f}`)}let ge=u===void 0?O:u,Ae=s===void 0?ce:s,le=n.mul(c.b,On),ae=n.is0(c.a)?y=>n.ZERO:y=>n.mul(c.a,y),qe=n.eql(c.a,n.neg(n.mul(n.ONE,On))),Ce=c.b;function G(y){let g=n.sqr(y),f=n.mul(g,y);return n.add(n.add(f,n.mul(y,c.a)),c.b)}function Ke(y,g){let f=n.sqr(g),m=G(y);return n.eql(f,m)}if(!Ke(c.Gx,c.Gy))throw new Error("bad curve params: generator point");let Ue=n.mul(n.pow(c.a,On),xo),In=n.mul(n.sqr(c.b),BigInt(27));if(n.is0(n.add(Ue,In)))throw new Error("bad curve params: a or b");function Ne(y,g,f=!1){if(!n.isValid(g)||f&&n.is0(g))throw new RangeError(`bad point coordinate ${y}`);return typeof g=="object"&&g!==null?n.create(g):g}function fe(y){if(!(y instanceof S))throw new Error("Weierstrass Point expected")}function Bn(y){if(!w||!w.basises)throw new Error("no endo");return vo(y,w.basises,r.ORDER)}function Ve(y,g,f,m){if(!r.isValid(m))throw new RangeError("invalid scalar: out of range");if(w){let{k1neg:k,k1:x,k2neg:C,k2:A}=Bn(m),E=new S(n.mul(f.X,w.beta),f.Y,f.Z);y.push(k?f.negate():f,C?E.negate():E),g.push(x,A)}else y.push(f),g.push(m)}let Ie=new WeakSet;class S{static BASE=new S(c.Gx,c.Gy,n.ONE);static ZERO=new S(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=r;X;Y;Z;constructor(g,f,m){this.X=Ne("x",g),this.Y=Ne("y",f,!0),this.Z=Ne("z",m),Object.freeze(this)}static CURVE(){return c}static fromAffine(g){let{x:f,y:m}=g||{};if(!g||!n.isValid(f)||!n.isValid(m))throw new Error("invalid affine point");if(g instanceof S)throw new Error("projective point not allowed");return n.is0(f)&&n.is0(m)?S.ZERO:new S(f,m,n.ONE)}static fromBytes(g){let f=S.fromAffine(Ae(U(g,void 0,"point")));return f.assertValidity(),f}static fromHex(g){return S.fromBytes(mn(g))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(g=6,f=!0){return Z(f,"isLazy"),de.setWindowSize(this,g),f||this.multiply(On),this}assertValidity(){let g=this;if(g.is0()){if(d&&n.is0(g.X)&&n.is0(g.Z))return;throw new RangeError("bad point: ZERO")}if(Ie.has(g))return;let{X:f,Y:m,Z:k}=g,x=n.sqr(k),C=n.mul(n.sqr(m),k),A=n.mul(n.sqr(f),f),E=n.add(n.add(A,ae(n.mul(f,x))),n.mul(c.b,n.mul(x,k)));if(!n.eql(C,E))throw new RangeError("bad point: equation left != right");if(!g.isTorsionFree())throw new RangeError("bad point: not in prime-order subgroup");Ie.add(g)}hasEvenY(){let{y:g}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(g)}equals(g){fe(g);let{X:f,Y:m,Z:k}=this,{X:x,Y:C,Z:A}=g,E=n.eql(n.mul(f,A),n.mul(x,k)),R=n.eql(n.mul(m,A),n.mul(C,k));return E&&R}negate(){return new S(this.X,n.neg(this.Y),this.Z)}double(){let{X:g,Y:f,Z:m}=this;if(qe){let I=n.sqr(g),D=n.sqr(f),j=n.sqr(m),_=n.mul(g,f);_=n.addN(_,_);let H=n.mul(g,m);H=n.addN(H,H);let L=n.mul(Ce,j);L=n.subN(L,H);let M=n.addN(L,L);return L=n.addN(M,L),M=n.subN(D,L),L=n.addN(D,L),L=n.mul(M,L),M=n.mul(M,_),_=n.addN(j,j),j=n.addN(j,_),H=n.mul(Ce,H),H=n.subN(H,j),H=n.subN(H,I),_=n.addN(H,H),H=n.addN(H,_),_=n.addN(I,I),I=n.addN(_,I),I=n.subN(I,j),I=n.mul(I,H),L=n.add(L,I),I=n.mul(f,m),I=n.addN(I,I),H=n.mul(I,H),M=n.sub(M,H),H=n.mul(I,D),H=n.add(H,H),H=n.add(H,H),new S(M,L,H)}let k=n.ZERO,x=n.ZERO,C=n.ZERO,A=n.mul(g,g),E=n.mul(f,f),R=n.mul(m,m),B=n.mul(g,f);return B=n.add(B,B),C=n.mul(g,m),C=n.add(C,C),k=ae(C),x=n.mul(le,R),x=n.add(k,x),k=n.sub(E,x),x=n.add(E,x),x=n.mul(k,x),k=n.mul(B,k),C=n.mul(le,C),R=ae(R),B=n.sub(A,R),B=ae(B),B=n.add(B,C),C=n.add(A,A),A=n.add(C,A),A=n.add(A,R),A=n.mul(A,B),x=n.add(x,A),R=n.mul(f,m),R=n.add(R,R),A=n.mul(R,B),k=n.sub(k,A),C=n.mul(R,E),C=n.add(C,C),C=n.add(C,C),new S(k,x,C)}add(g){fe(g);let{X:f,Y:m,Z:k}=this,{X:x,Y:C,Z:A}=g;if(qe){let M=n.mul(f,x),F=n.mul(m,C),Y=n.mul(k,A),W=n.addN(f,m),Q=n.addN(x,C);W=n.mul(W,Q),Q=n.addN(M,F),W=n.subN(W,Q),Q=n.addN(m,k);let q=n.addN(C,A);Q=n.mul(Q,q),q=n.addN(F,Y),Q=n.subN(Q,q),q=n.addN(f,k);let K=n.addN(x,A);q=n.mul(q,K),K=n.addN(M,Y),K=n.subN(q,K);let re=n.mul(Ce,Y);return q=n.subN(K,re),re=n.addN(q,q),q=n.addN(q,re),re=n.subN(F,q),q=n.addN(F,q),K=n.mul(Ce,K),F=n.addN(Y,Y),Y=n.addN(F,Y),K=n.subN(K,Y),K=n.subN(K,M),F=n.addN(K,K),K=n.addN(F,K),F=n.addN(M,M),M=n.addN(F,M),M=n.subN(M,Y),F=n.mul(Q,K),Y=n.mul(M,K),K=n.mul(q,re),K=n.add(K,Y),q=n.mul(W,q),q=n.sub(q,F),re=n.mul(Q,re),F=n.mul(W,M),re=n.add(re,F),new S(q,K,re)}let E=n.ZERO,R=n.ZERO,B=n.ZERO,I=n.mul(f,x),D=n.mul(m,C),j=n.mul(k,A),_=n.add(f,m),H=n.add(x,C);_=n.mul(_,H),H=n.add(I,D),_=n.sub(_,H),H=n.add(f,k);let L=n.add(x,A);return H=n.mul(H,L),L=n.add(I,j),H=n.sub(H,L),L=n.add(m,k),E=n.add(C,A),L=n.mul(L,E),E=n.add(D,j),L=n.sub(L,E),B=ae(H),E=n.mul(le,j),B=n.add(E,B),E=n.sub(D,B),B=n.add(D,B),R=n.mul(E,B),D=n.add(I,I),D=n.add(D,I),j=ae(j),H=n.mul(le,H),D=n.add(D,j),j=n.sub(I,j),j=ae(j),H=n.add(H,j),I=n.mul(D,H),R=n.add(R,I),I=n.mul(L,H),E=n.mul(_,E),E=n.sub(E,I),I=n.mul(_,D),B=n.mul(L,B),B=n.add(B,I),new S(E,R,B)}subtract(g){return fe(g),this.add(g.negate())}is0(){return this.equals(S.ZERO)}multiply(g){if(!r.isValidNot0(g))throw new RangeError("invalid scalar: out of range");let{p:f,f:m}=de.mulSecret(this,g,o,Be);return Be([f,m])[0]}multiplyUnsafe(g){let f=this,m=g;if(!r.isValid(m))throw new RangeError("invalid scalar: out of range");if(m===pe||f.is0())return S.ZERO;if(m===Oe)return f;if(de.hasWindowSize(this))return de.mulUnsafe(f,m,Be);let k=[],x=[];return Ve(k,x,f,m),Cn(S,k,x)}mulAddUnsafe(g,f,m){fe(f);let k=[],x=[];return Ve(k,x,this,g),Ve(k,x,f,m),Cn(S,k,x)}toAffine(g){let f=this,m=g;if(m!=null&&!n.isValid(m))throw new RangeError('"invertedZ" expected valid field element');let{X:k,Y:x,Z:C}=f;if(n.eql(C,n.ONE))return{x:k,y:x};let A=f.is0();m==null&&(m=A?n.ONE:n.inv(C));let E=n.mul(k,m),R=n.mul(x,m),B=n.mul(C,m);if(A)return{x:n.ZERO,y:n.ZERO};if(!n.eql(B,n.ONE))throw new Error("invZ was invalid");return{x:E,y:R}}isTorsionFree(){return o===Oe?!0:p?p(S,this):de.mulUnsafe(this,i).is0()}clearCofactor(){return o===Oe?this:h?h(S,this):o<r.ORDER?this.multiplyUnsafe(o):de.mulUnsafe(this,o,Be)}isSmallOrder(){return o===Oe?this.is0():this.clearCofactor().is0()}toBytes(g=!0){return Z(g,"isCompressed"),this.assertValidity(),ge(S,this,g)}toHex(g=!0){return Yn(this.toBytes(g))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let Be=y=>ba(S,y),de=new Tn(S,b);return de.bits>=6&&S.BASE.precompute(6),Object.freeze(S.prototype),Object.freeze(S),S}function Ha(t){return Uint8Array.of(t?2:3)}function Oa(t,e){return{secretKey:e.BYTES,publicKey:1+t.BYTES,publicKeyUncompressed:1+2*t.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function To(t,e={}){De(t),ne(e,{},{randomBytes:"function"});let{Fn:a}=t,n=P(e,"randomBytes")??bn,r=Object.assign(Oa(t.Fp,a),{seed:Math.max(vn(a.ORDER),16)});function c(u){try{let b=a.fromBytes(u);return a.isValidNot0(b)}catch{return!1}}function o(u,b){let{publicKey:w,publicKeyUncompressed:v}=r;b!==void 0&&Z(b,"isCompressed");try{let T=u.length;return b===!0&&T!==w||b===!1&&T!==v?!1:!t.fromBytes(u).is0()}catch{return!1}}function i(u){return u=u===void 0?n(r.seed):u,xn(U(u,r.seed,"seed"),a.ORDER)}function l(u,b=!0){return t.BASE.multiply(a.fromBytes(u)).toBytes(b)}function d(u){let{secretKey:b,publicKey:w,publicKeyUncompressed:v}=r,T=a._lengths;if(!Se(u))return;let O=U(u,void 0,"key").length,ce=O===w||O===v,ge=O===b||!!T?.includes(O);if(!(ce&&ge))return ce}function h(u,b,w=!0){if(d(u)===!0)throw new Error("first arg must be private key");if(d(b)===!1)throw new Error("second arg must be public key");let v=a.fromBytes(u),T=t.fromBytes(b);if(T.is0())throw new Error("invalid public key: point at infinity");return T.multiply(v).toBytes(w)}let p={isValidSecretKey:c,isValidPublicKey:o,randomSecretKey:i},s=va(i,l);return Object.freeze(p),Object.freeze(r),Object.freeze({getPublicKey:l,getSharedSecret:h,keygen:s,Point:t,utils:p,lengths:r})}function Aa(t,e,a={}){De(t);let n=e;cn(n),ne(a,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let r=Object.create(null);for(let y of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let g=P(a,y);g!==void 0&&(r[y]=g)}let c=r.randomBytes===void 0?bn:r.randomBytes,o=r.hmac===void 0?(y,g)=>xa(n,y,g):r.hmac,{Fp:i,Fn:l}=t,{ORDER:d,BITS:h}=l,p=vn(d),s=ot(c,p),{keygen:u,getPublicKey:b,getSharedSecret:w,utils:v,lengths:T}=To(t,r),O={prehash:!0,lowS:typeof r.lowS=="boolean"?r.lowS:!0,format:"compact",extraEntropy:!1},ce=d*Ca+Oe<i.ORDER;function ge(y){let g=d>>Oe;return y>g}function Ae(y,g){if(!l.isValidNot0(g))throw new Error(`invalid signature ${y}: out of range 1..Point.Fn.ORDER`);return g}function le(){if(!i.isOdd)throw new Error("Field doesn't support isOdd")}function ae(y,g,f){return le(),(y===f?0:2)|Number(i.isOdd(g))}function qe(){if(ce)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function Ce(y,g){ct(g);let f=T.signature,m=g==="compact"?f:g==="recovered"?f+1:void 0;return U(y,m)}class G{r;s;recovery;constructor(g,f,m){if(this.r=Ae("r",g),this.s=Ae("s",f),m!=null){if(qe(),![0,1,2,3].includes(m))throw new Error("invalid recovery id");this.recovery=m}Object.freeze(this)}static fromBytes(g,f=O.format){Ce(g,f);let m;if(f==="der"){if(g.length>2*l.BYTES+16)throw new Hn.Err("invalid signature: DER signature too long");let{r:A,s:E}=Hn.toSig(U(g),l.BYTES+1);return new G(A,E)}f==="recovered"&&(m=g[0],f="compact",g=g.subarray(1));let k=T.signature/2,x=g.subarray(0,k),C=g.subarray(k,k*2);return new G(l.fromBytes(x),l.fromBytes(C),m)}static fromHex(g,f){return this.fromBytes(mn(g),f)}assertRecovery(){let{recovery:g}=this;if(g==null)throw new Error("invalid recovery id: must be present");return g}addRecoveryBit(g){return new G(this.r,this.s,g)}recoverPublicKey(g){let{r:f,s:m}=this,k=this.assertRecovery(),x=k===2||k===3?f+d:f;if(!i.isValid(x))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let C=i.toBytes(x),A=t.fromBytes(ue(Ha((k&1)===0),C)),E=l.inv(x),R=Ue(U(g,void 0,"msgHash")),B=l.create(-R*E),I=l.create(m*E),D=t.BASE.mulAddUnsafe(B,A,I);if(D.is0())throw new Error("invalid recovery: point at infinify");return D.assertValidity(),D}hasHighS(){return ge(this.s)}toBytes(g=O.format){if(ct(g),g==="der")return mn(Hn.hexFromSig(this));let{r:f,s:m}=this,k=l.toBytes(f),x=l.toBytes(m);return g==="recovered"?(qe(),ue(Uint8Array.of(this.assertRecovery()),k,x)):ue(k,x)}toHex(g){return Yn(this.toBytes(g))}}Object.freeze(G.prototype),Object.freeze(G);let Ke=r.bits2int===void 0?function(g){if(g.length>8192)throw new Error("input is too large");let f=ie(g),m=g.length*8-h;return m>0?f>>BigInt(m):f}:r.bits2int,Ue=r.bits2int_modN===void 0?function(g){return l.create(Ke(g))}:r.bits2int_modN,In=We(h);function Ne(y){return Xn("num < 2^"+h,y,pe,In),l.toBytes(y)}function fe(y,g){return U(y,void 0,"message"),g?U(n(y),void 0,"prehashed message"):y}function Bn(y,g,f){let{lowS:m,prehash:k,extraEntropy:x,format:C}=st(f,O);y=fe(y,k);let A=Ue(y),E=l.fromBytes(g);if(!l.isValidNot0(E))throw new Error("invalid private key");let R=[Ne(E),Ne(A)];if(x!==!1){let j=x===!0?c(T.secretKey):x;R.push(U(j,void 0,"extraEntropy"))}let B=ue(...R),I=A;function D(j){let _=Ke(j);if(!l.isValidNot0(_))return;let H=t.BASE.multiply(_).toAffine(),L=l.create(H.x);if(L===pe)return;let M;if(s!==void 0){let W=ie(xn(s(p),d)),Q=l.inv(l.mul(W,_)),q=l.mul(W,I),K=l.mul(W,E);M=l.create(Q*l.create(q+K*L))}else{let W=da(_,d);M=l.create(W*l.create(I+L*E))}if(M===pe)return;let F=ae(H.x,H.y,L),Y=M;return m&&ge(M)&&(Y=l.neg(M),F^=1),new G(L,Y,ce?void 0:F)}return{seed:B,k2sig:D,format:C}}function Ve(y,g,f={}){let{seed:m,k2sig:k,format:x}=Bn(y,g,f);return na(n.outputLen,l.BYTES,o)(m,k).toBytes(x)}let Ie;function S(){if(Ie!==void 0)return Ie;let y=[],g=[[t.BASE,!0],[t.BASE,!1],[t.ZERO,!0]];for(let[f,m]of g)try{let k=f.toBytes(m).length;y.includes(k)||y.push(k)}catch{}return Ie=y}function Be(y,g,f,m={}){let{lowS:k,prehash:x,format:C}=st(m,O);f=U(f,void 0,"publicKey");let A=S();if(!A.includes(f.length))throw new RangeError(`"publicKey" expected Uint8Array of length ${A.join(" or ")}, got length=${f.length}`);if(g=fe(g,x),!Se(y)){let E=y instanceof G?", use sig.toBytes()":"";throw new TypeError("verify expects Uint8Array signature"+E)}Ce(y,C);try{let E=G.fromBytes(y,C),R=t.fromBytes(f);if(R.is0()||k&&E.hasHighS())return!1;let{r:B,s:I}=E,D=Ue(g),j=l.inv(I),_=l.create(D*j),H=l.create(B*j),L=t.BASE.mulAddUnsafe(_,R,H);if(L.is0())return!1;let M=L.toAffine();return!(l.create(M.x)!==B||C==="recovered"&&E.recovery!==ae(M.x,M.y,B))}catch{return!1}}function de(y,g,f={}){let{prehash:m}=st(f,O);return g=fe(g,m),G.fromBytes(y,"recovered").recoverPublicKey(g).toBytes()}return Object.freeze({keygen:u,getPublicKey:b,getSharedSecret:w,utils:v,lengths:T,Point:t,sign:Ve,verify:Be,recoverPublicKey:de,Signature:G,hash:n})}var dt={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Co={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Na=BigInt(2);function Eo(t){let e=dt.p,a=BigInt(3),n=BigInt(6),r=BigInt(11),c=BigInt(22),o=BigInt(23),i=BigInt(44),l=BigInt(88),d=t*t*t%e,h=d*d*t%e,p=X(h,a,e)*h%e,s=X(p,a,e)*h%e,u=X(s,Na,e)*d%e,b=X(u,r,e)*u%e,w=X(b,c,e)*b%e,v=X(w,i,e)*w%e,T=X(v,l,e)*v%e,O=X(T,i,e)*w%e,ce=X(O,a,e)*h%e,ge=X(ce,o,e)*b%e,Ae=X(ge,n,e)*d%e,le=X(Ae,Na,e);if(!lt.eql(lt.sqr(le),t))throw new Error("Cannot find square root");return le}var lt=je(dt.p,{sqrt:Eo}),Ho=Ea(dt,{Fp:lt,endo:Co}),Ia=Aa(Ho,Ze);var ut=new Int32Array(new ArrayBuffer(64)),Ba=new Int32Array(32),La=new Int32Array(new ArrayBuffer(20)),Ma=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function Oo(t,e,a){t[e]=a,t[e+1]=a>>>8,t[e+2]=a>>>16,t[e+3]=a>>>24}function ht(t,e){let a=t[0],n=a,r=t[1],c=r,o=t[2],i=o,l=t[3],d=l,h=t[4],p=h,s,u;s=(a+e[0]|0)+(r^(o^l))|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[5]|0)+(c^(i|~d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[1]|0)+(r^(o^l))|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[14]|0)+(c^(i|~d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[2]|0)+(r^(o^l))|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[7]|0)+(c^(i|~d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[3]|0)+(r^(o^l))|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[0]|0)+(c^(i|~d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[4]|0)+(r^(o^l))|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[9]|0)+(c^(i|~d))|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[5]|0)+(r^(o^l))|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[2]|0)+(c^(i|~d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[6]|0)+(r^(o^l))|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[11]|0)+(c^(i|~d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[7]|0)+(r^(o^l))|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[4]|0)+(c^(i|~d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[8]|0)+(r^(o^l))|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[13]|0)+(c^(i|~d))|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[9]|0)+(r^(o^l))|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[6]|0)+(c^(i|~d))|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[10]|0)+(r^(o^l))|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[15]|0)+(c^(i|~d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[11]|0)+(r^(o^l))|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[8]|0)+(c^(i|~d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[12]|0)+(r^(o^l))|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[1]|0)+(c^(i|~d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[13]|0)+(r^(o^l))|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[10]|0)+(c^(i|~d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[14]|0)+(r^(o^l))|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[3]|0)+(c^(i|~d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=(a+e[15]|0)+(r^(o^l))|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1352829926|0)+e[12]|0)+(c^(i|~d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[7]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[6]|0)+(c&d|i&~d)|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[4]|0)+(l^r&(o^l))|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[11]|0)+(c&d|i&~d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[13]|0)+(l^r&(o^l))|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[3]|0)+(c&d|i&~d)|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[1]|0)+(l^r&(o^l))|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[7]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[10]|0)+(l^r&(o^l))|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[0]|0)+(c&d|i&~d)|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[6]|0)+(l^r&(o^l))|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[13]|0)+(c&d|i&~d)|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[15]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[5]|0)+(c&d|i&~d)|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[3]|0)+(l^r&(o^l))|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[10]|0)+(c&d|i&~d)|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[12]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[14]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[0]|0)+(l^r&(o^l))|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[15]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[9]|0)+(l^r&(o^l))|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[8]|0)+(c&d|i&~d)|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[5]|0)+(l^r&(o^l))|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[12]|0)+(c&d|i&~d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[2]|0)+(l^r&(o^l))|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[4]|0)+(c&d|i&~d)|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[14]|0)+(l^r&(o^l))|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[9]|0)+(c&d|i&~d)|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[11]|0)+(l^r&(o^l))|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[1]|0)+(c&d|i&~d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1518500249|0)+e[8]|0)+(l^r&(o^l))|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1548603684|0)+e[2]|0)+(c&d|i&~d)|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[3]|0)+((r|~o)^l)|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[15]|0)+((c|~i)^d)|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[10]|0)+((r|~o)^l)|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[5]|0)+((c|~i)^d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[14]|0)+((r|~o)^l)|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[1]|0)+((c|~i)^d)|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[4]|0)+((r|~o)^l)|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[3]|0)+((c|~i)^d)|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[9]|0)+((r|~o)^l)|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[7]|0)+((c|~i)^d)|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[15]|0)+((r|~o)^l)|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[14]|0)+((c|~i)^d)|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[8]|0)+((r|~o)^l)|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[6]|0)+((c|~i)^d)|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[1]|0)+((r|~o)^l)|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[9]|0)+((c|~i)^d)|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[2]|0)+((r|~o)^l)|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[11]|0)+((c|~i)^d)|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[7]|0)+((r|~o)^l)|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[8]|0)+((c|~i)^d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[0]|0)+((r|~o)^l)|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[12]|0)+((c|~i)^d)|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[6]|0)+((r|~o)^l)|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[2]|0)+((c|~i)^d)|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[13]|0)+((r|~o)^l)|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[10]|0)+((c|~i)^d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[11]|0)+((r|~o)^l)|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[0]|0)+((c|~i)^d)|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[5]|0)+((r|~o)^l)|0,u=(s<<7|s>>>25)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[4]|0)+((c|~i)^d)|0,u=(s<<7|s>>>25)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+1859775393|0)+e[12]|0)+((r|~o)^l)|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+1836072691|0)+e[13]|0)+((c|~i)^d)|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[1]|0)+(r&l|o&~l)|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[8]|0)+(d^c&(i^d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[9]|0)+(r&l|o&~l)|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[6]|0)+(d^c&(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[11]|0)+(r&l|o&~l)|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[4]|0)+(d^c&(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[10]|0)+(r&l|o&~l)|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[1]|0)+(d^c&(i^d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[0]|0)+(r&l|o&~l)|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[3]|0)+(d^c&(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[8]|0)+(r&l|o&~l)|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[11]|0)+(d^c&(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[12]|0)+(r&l|o&~l)|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[15]|0)+(d^c&(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[4]|0)+(r&l|o&~l)|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[0]|0)+(d^c&(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[13]|0)+(r&l|o&~l)|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[5]|0)+(d^c&(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[3]|0)+(r&l|o&~l)|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[12]|0)+(d^c&(i^d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[7]|0)+(r&l|o&~l)|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[2]|0)+(d^c&(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[15]|0)+(r&l|o&~l)|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[13]|0)+(d^c&(i^d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[14]|0)+(r&l|o&~l)|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[9]|0)+(d^c&(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[5]|0)+(r&l|o&~l)|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[7]|0)+(d^c&(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[6]|0)+(r&l|o&~l)|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[10]|0)+(d^c&(i^d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1894007588|0)+e[2]|0)+(r&l|o&~l)|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=((n+2053994217|0)+e[14]|0)+(d^c&(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[4]|0)+(r^(o|~l))|0,u=(s<<9|s>>>23)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[12]|0)+(c^(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[0]|0)+(r^(o|~l))|0,u=(s<<15|s>>>17)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[15]|0)+(c^(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[5]|0)+(r^(o|~l))|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[10]|0)+(c^(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[9]|0)+(r^(o|~l))|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[4]|0)+(c^(i^d))|0,u=(s<<9|s>>>23)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[7]|0)+(r^(o|~l))|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[1]|0)+(c^(i^d))|0,u=(s<<12|s>>>20)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[12]|0)+(r^(o|~l))|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[5]|0)+(c^(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[2]|0)+(r^(o|~l))|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[8]|0)+(c^(i^d))|0,u=(s<<14|s>>>18)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[10]|0)+(r^(o|~l))|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[7]|0)+(c^(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[14]|0)+(r^(o|~l))|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[6]|0)+(c^(i^d))|0,u=(s<<8|s>>>24)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[1]|0)+(r^(o|~l))|0,u=(s<<12|s>>>20)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[2]|0)+(c^(i^d))|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[3]|0)+(r^(o|~l))|0,u=(s<<13|s>>>19)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[13]|0)+(c^(i^d))|0,u=(s<<6|s>>>26)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[8]|0)+(r^(o|~l))|0,u=(s<<14|s>>>18)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[14]|0)+(c^(i^d))|0,u=(s<<5|s>>>27)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[11]|0)+(r^(o|~l))|0,u=(s<<11|s>>>21)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[0]|0)+(c^(i^d))|0,u=(s<<15|s>>>17)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[6]|0)+(r^(o|~l))|0,u=(s<<8|s>>>24)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[3]|0)+(c^(i^d))|0,u=(s<<13|s>>>19)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[15]|0)+(r^(o|~l))|0,u=(s<<5|s>>>27)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[9]|0)+(c^(i^d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,s=((a+-1454113458|0)+e[13]|0)+(r^(o|~l))|0,u=(s<<6|s>>>26)+h|0,a=h,h=l,l=o<<10|o>>>22,o=r,r=u,s=(n+e[11]|0)+(c^(i^d))|0,u=(s<<11|s>>>21)+p|0,n=p,p=d,d=i<<10|i>>>22,i=c,c=u,u=(t[1]+o|0)+d|0,t[1]=(t[2]+l|0)+p|0,t[2]=(t[3]+h|0)+n|0,t[3]=(t[4]+a|0)+c|0,t[4]=(t[0]+r|0)+i|0,t[0]=u}function Ao(t,e,a,n){let r=0;for(;r+4<=e;r+=4)a[r>>>2]=t[r]|t[r+1]<<8|t[r+2]<<16|t[r+3]<<24;let c=0,o=0;for(;r<e;r++,o+=8)c|=t[r]<<o;a[r>>>2]=c|128<<o;let i=e>55;if(a[i?30:14]=e*8,n.set(Ma),ht(n,a),i){for(let d=0;d<16;d++)a[d]=a[d+16];ht(n,a)}let l=new Uint8Array(20);for(let d=0;d<5;d++)Oo(l,4*d,n[d]);return l}function No(t,e){try{return Ao(t,e,Ba,La)}finally{let a=e>55?32:16;for(let n=0;n<a;n++)Ba[n]=0;for(let n=0;n<5;n++)La[n]=0}}var pt=class extends Me{S=Ma.slice();constructor(){super(64,20,8,!0)}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,a){for(let n=0;n<16;n++,a+=4)ut[n]=e.getInt32(a,!0);ht(this.S,ut)}roundClean(){for(let e=0;e<16;e++)ut[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<5;e++)this.S[e]=0}},Io=hn(()=>new pt);function Bo(t){return un(t,119,No)}var Sa=Bo(Io);var ft=_t(Ze),gt=41,Lo=100,Mo=169;var Ra=t=>Mt(t,St),So=t=>Sa(Ze(t)),Ro=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),zo=t=>{let e=new Uint8Array(21);return e[0]=gt,e.set(So(t),1),ft.encode(e)};function en(t){try{let e=ft.decode(String(t).trim());return e.length!==21||e[0]!==gt&&e[0]!==Lo?null:{kind:e[0]===gt?"key":"script",hash:Ro(e.slice(1))}}catch{return null}}function za(t){let e=ft.decode(String(t).trim());if(e[0]!==Mo||!(e.length===33||e.length===34&&e[33]===1))throw new Error("This is not an HTMLCOIN private key.");let a=e.slice(1,33);return{priv:a,compressed:e.length===34,address:zo(Ia.getPublicKey(a,e.length===34))}}var Es=new TextEncoder,Hs=new TextDecoder;var nn=`Home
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
`;var ja=`Simula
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
`;var Da=`ہوم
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
`;var _a=`होम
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
`;var Pa=`الرئيسية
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
`;var qa=`خانه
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
`;var Ka=`Inicio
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
`;var Ua=`Início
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
`;var Va=`Accueil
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
`;var Fa=`Start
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
`;var Ga=`Start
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
`;var Ya=`Главная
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
`;var $a=`Ana sayfa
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
`;var Za=`Beranda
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
`;var Ja=`Trang chủ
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
`;var Xa=`홈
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
`;var Wa=`ホーム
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
`;var Qa=`首页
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
`;var Gs="about tech paper com sup h1 sub cta1 cta2 st_sync st_pause st_live st_off blocks about_h about_p tech_h t1h t1 t2h t2 t3h t3 n1 n2 n3 plan_h p1 p2 p3 p4 wallet_h wallet_p paper_h paper_p com_h com_p who_h who_p foot".split(" "),An={en:"English",tl:"Filipino",ur:"اردو",hi:"हिन्दी",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",nl:"Nederlands",ru:"Русский",tr:"Türkçe",id:"Bahasa Indonesia",vi:"Tiếng Việt",ko:"한국어",ja:"日本語",zh:"中文"};var er={en:nn,tl:ja,ur:Da,hi:_a,ar:Pa,fa:qa,es:Ka,pt:Ua,fr:Va,de:Fa,nl:Ga,ru:Ya,tr:$a,id:Za,vi:Ja,ko:Xa,ja:Wa,zh:Qa},mt=t=>t.trimEnd().split(`
`),ni=new Map(mt(nn).map((t,e)=>[t,e]));var gc=mt(nn);var nr=t=>!!er[t],N=(t,e,...a)=>{let n=ni.get(e);return(n===void 0?e:mt(er[t]||nn)[n]).replace(/\{(\d)\}/g,(r,c)=>a[c])};function tr(t){let e=t.toLowerCase().split(/[^a-z]+/).filter(Boolean);for(let a of[12,15,18,21,24])for(let n=0;n+a<=e.length;n++)if(Ra(e.slice(n,n+a).join(" ")))return!0;return t.split(/[^A-Za-z0-9]+/).some(a=>{if(/^(0x)?[0-9a-f]{64}$/i.test(a)||a.length<50||a.length>53)return!1;try{return za(a),!0}catch{return!1}})}function _e(t,e){t=String(t);let a=t[0]==="-";a&&(t=t.slice(1)),t=t.padStart(e+1,"0");let n=t.slice(0,t.length-e),r=e?t.slice(-e).replace(/0+$/,""):"";return(a?"-":"")+n.replace(/\B(?=(\d{3})+$)/g,",")+(r?"."+r:"")}var ti=`en|Open HTMLCOIN|Welcome to HTMLCOIN. Open the app for your wallet, news and support, or send me an address that starts with H to see its balance.|I deleted your message because it contained wallet words or a private key. That wallet is no longer safe. Make a new one and move your coins there when sending opens.|I will remember this address for /balance. Send /logout to delete it.|The address was deleted.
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
zh|打开 HTMLCOIN|欢迎来到 HTMLCOIN。打开应用可使用钱包、查看消息和获取支持，也可以发送以 H 开头的地址来查询余额。|我已删除你的消息，因为其中含有钱包单词或私钥。那个钱包已不安全。请创建新钱包，并在转账开放后把币转过去。|我会为 /balance 记住此地址。发送 /logout 可将其删除。|地址已删除。`,we=Object.fromEntries(ti.split(`
`).map(t=>{let e=t.split("|");if(e.length!==6)throw new Error("bad line "+e[0]);return[e[0],{open:e[1],hi:e[2],bad:e[3],saved:e[4],forgot:e[5]}]}));var rr=process.env.TG_TOKEN||"",oi=process.env.TG_API||"https://api.telegram.org",ii=process.env.HUB_URL||"http://htmlcoin-web:8799",Nn=process.env.SITE_URL||"https://htmlcoin.digitalbloomco.us",or=t=>String(t).split(rr||"\0").join("***"),se=(...t)=>console.log(new Date().toISOString(),...t.map(or)),kt=t=>new Promise(e=>setTimeout(e,t));async function ee(t,e={},a=2e4){let n=await fetch(`${oi}/bot${rr}/${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:AbortSignal.timeout(a)}),r=await n.json();if(!r.ok){let c=new Error(t+": "+r.description);throw c.code=r.error_code,c.wait=r.parameters&&r.parameters.retry_after,c}return r.result}if(process.argv[2]==="check")try{let t=await ee("getMe");console.log("OK: bot @"+t.username),process.exit(0)}catch(t){console.log("STOP: Telegram did not accept this token ("+or(t.message)+")"),process.exit(1)}var xe=new ai((process.env.DATA_DIR||"/data")+"/bot.db");xe.exec("PRAGMA journal_mode=WAL; PRAGMA temp_store=MEMORY; CREATE TABLE IF NOT EXISTS chats(id INTEGER PRIMARY KEY, address TEXT NOT NULL); CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT NOT NULL); CREATE TABLE IF NOT EXISTS lang(id INTEGER PRIMARY KEY, l TEXT NOT NULL);");var Te=async t=>{let e=await fetch(ii+t,{signal:AbortSignal.timeout(2e4)}),a=await e.json();if(!e.ok)throw new Error(a.error||"hub");return a},wt=(t,e)=>new Date(e*1e3).toLocaleDateString(t==="en"?"en-GB":t,{calendar:"gregory",timeZone:"UTC",day:"numeric",month:"long",year:"numeric"}),si=t=>{let e=xe.prepare("SELECT l FROM lang WHERE id=?").get(t.chat.id);return e&&nr(e.l)?e.l:"en"},ir=t=>t==="en"?"":"&lang="+t,te=(t,e="/",a)=>({inline_keyboard:[[{text:a||we[t].open,web_app:{url:Nn+e.replace(/^([^#]*)/,"$1?tg=1"+ir(t))}}]]}),ar={syncing:"Copying the chain",paused:"Chain is paused",live:"Chain is running",offline:"Node is offline"};async function ci(t){let e=await Te("/api/status"),a=[N(t,ar[e.state]||ar.offline)];return e.height&&a.push(N(t,"{0}% copied. Latest block here: {1}. Connected nodes: {2}.",Math.min(100,e.height/e.target*100).toFixed(1),wt(t,e.tipTime),e.peers)),a.join(`
`)}var sr=(t,e)=>e.state==="syncing"&&e.tipTime?N(t,"Not final. Our node has copied blocks up to {0}, so newer coins are not counted yet.",wt(t,e.tipTime)):e.state==="paused"?N(t,"Balance on {0}, the latest block we have.",wt(t,e.tipTime)):e.state==="offline"?N(t,"The node is offline, so this may be old."):"";async function cr(t,e,a){let n=en(e);if(n.kind!=="key")return[];let r;try{r=await Te("/api/tokens/"+n.hash)}catch{return[N(t,"Token balances could not be loaded.")]}let c=r.tokens.filter(d=>d.balance!=="0"),o=d=>_e(d.balance,d.decimals)+" "+d.symbol+(d.name&&d.name!==d.symbol?" ("+d.name+")":""),i=c.filter(d=>!d.listed).slice(0,30),l=c.filter(d=>d.listed).map(o);return i.length&&l.push("",N(t,"Other tokens, not checked by the team")+":",...i.map(o)),!c.length&&!a&&l.push(N(t,"No HRC20 tokens were found at this address.")),r.complete||l.push("",N(t,"The token search is still running, so some tokens may be missing.")),l}async function lr(t,e){let a=await Te("/api/address/"+e),n=[e,"",_e(a.balance,8)+" HTML"];return a.immature!=="0"&&n.push(N(t,"Still maturing from staking or mining: {0} HTML",_e(a.immature,8))),[...n,...await cr(t,e,!0),"",sr(t,a)].join(`
`).trim()}var li=async(t,e)=>[e,"",N(t,"HRC20 tokens")+":",...await cr(t,e),"",sr(t,await Te("/api/status"))].join(`
`).trim();async function di(t,e,a){let n=await Te("/api/hrc20"),r=n.tokens.find(l=>l.symbol===e.toUpperCase());if(!r)return n.tokens.map(l=>"/token "+l.symbol+"  "+l.name).join(`
`);let c=l=>l===null?"…":l.toLocaleString("en-US"),o=[r.name+" ("+r.symbol+")",N(t,"Contract")+": "+r.contract];r.supply===null?o.push(N(t,"Our node has not reached this token yet.")):o.push(N(t,"Total supply")+": "+_e(r.supply,r.decimals),N(t,"Holders")+": "+c(r.holders),N(t,"Transfers")+": "+c(r.transfers)),o.push(N(t,"No market price"));let i=a&&en(a);if(i&&i.kind==="key"&&r.supply!==null){let l=(await Te("/api/tokens/"+i.hash)).tokens.find(d=>d.contract===r.contract);l&&o.push("",N(t,"Your assets")+": "+_e(l.balance,l.decimals)+" "+l.symbol)}return o.join(`
`)}var dr=[["login","Connect your wallet"],["balance","HTML and token balances"],["hrc20","All your HRC20 tokens"],["token","Details of one token"],["wallet","Show the connected address"],["logout","Disconnect the wallet"],["market","Services, jobs and items for sale"],["card","Digital card"],["pets","Pets"],["language","Language"],["status","Network"],["news","News from the team"],["support","Ask the team"],["app","HTMLCOIN"],["help","?"]],Pe=t=>dr.slice(0,13).map(([e,a])=>"/"+e+"  "+N(t,a)).join(`
`),ur=(t,e)=>xe.prepare("INSERT INTO chats(id,address) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET address=excluded.address").run(t,e),ve=new Map;async function bt(t,e){for(let[n,r]of ve)r.chat===e&&ve.delete(n);if(ve.size>2e3)throw new Error("too many logins");let a=ri(16).toString("base64url");return ve.set(a,{chat:e,l:t,t:Date.now()+6e5}),{inline_keyboard:[[{text:N(t,"Connect wallet"),web_app:{url:Nn+"/app?tg=1&link="+a+ir(t)+"#wallet"}}]]}}(async function t(){for(let[e,a]of ve){if(a.t<Date.now()){ve.delete(e);continue}try{let{address:n}=await Te("/api/link/"+e);if(n&&en(n)){ve.delete(e),ur(a.chat,n);let r=n;try{r=await lr(a.l,n)}catch(c){se("login",c.message)}await ee("sendMessage",{chat_id:a.chat,text:N(a.l,"Wallet connected")+`

`+r+`

`+Pe(a.l)})}}catch(n){se("login",n.message)}}setTimeout(t,ve.size?2500:1e3).unref()})();var vt=new Map;setInterval(()=>vt.clear(),6e4).unref();async function ui(t){let e=(t.text||t.caption||"").trim(),a=t.chat.id;if(!e)return;let n=si(t),r=(d,h)=>ee("sendMessage",{chat_id:a,text:d,reply_markup:h,link_preview_options:{is_disabled:!0}});if(tr(e)){let d=!0;try{await ee("deleteMessage",{chat_id:a,message_id:t.message_id})}catch{d=!1}d&&await r(we[n].bad);return}if(t.chat.type!=="private")return;let c=(vt.get(a)||0)+1;if(vt.set(a,c),c>20){c===21&&await r(N(n,"Too many tries. Please wait and try again."));return}let[o,i]=e.split(/\s+/),l=o.startsWith("/")?o.slice(1).split("@")[0].toLowerCase():"";try{if(l==="login")return await r(N(n,'Press the button, open your wallet and tap "Connect to the bot". Your keys stay on your device.'),await bt(n,a));if(l==="start")return await r(we[n].hi+`

`+Pe(n)+`

`+N(n,"Never send your 12 words, private key or password."),{inline_keyboard:[...te(n).inline_keyboard,...(await bt(n,a)).inline_keyboard]});if(l==="help")return await r(Pe(n)+`

`+N(n,"Never send your 12 words, private key or password."),te(n));if(l==="language")return await r("Choose your language",{inline_keyboard:Object.entries(An).reduce((u,[b,w],v)=>(v%3===0&&u.push([]),u[u.length-1].push({text:w,callback_data:"l:"+b}),u),[])});if(l==="app")return await r("HTMLCOIN",te(n));if(l==="status")return await r(await ci(n),te(n,"/app#home"));if(l==="card"||l==="pets")return await r(N(n,l==="card"?"Share your contact details with one link or QR code.":"Keep health records and make a page that helps if a pet gets lost."),te(n,"/app#"+l,N(n,l==="card"?"Digital card":"Pets")));if(l==="market")return await r(N(n,"Services, jobs and items for sale"),te(n,"/app#market",N(n,"Market")));if(l==="support")return await r(N(n,"Ask the team"),te(n,"/app#support",N(n,"Support")));if(l==="news"){let u=(await Te("/api/desk/news")).news.slice(0,3);return await r(u.length?u.map(b=>b.title+`
`+b.body.slice(0,900)).join(`

`):N(n,"No news yet. Updates about the restart will appear here."),te(n,"/app#news",N(n,"News")))}if(l==="logout"||l==="forget")return xe.prepare("DELETE FROM chats WHERE id=?").run(a),await r(we[n].forgot);let d=xe.prepare("SELECT address FROM chats WHERE id=?").get(a),h=d&&d.address,p=u=>/^[A-Za-z0-9]{20,64}$/.test(u)&&en(u);if(l==="token")return await r(await di(n,i||"",h));if(l&&!["balance","hrc20","tokens","wallet"].includes(l))return await r(Pe(n));let s=l?(l==="wallet"?null:i)||h:e;if(!s)return await r(N(n,"Send /login first, or send an address that starts with H."),await bt(n,a));if(!p(s))return await r(N(n,"This is not an HTMLCOIN address.")+`

`+Pe(n),te(n));if(l==="wallet")return await r(s,te(n,"/app#wallet",N(n,"Wallet")));if(l==="hrc20"||l==="tokens")return await r(await li(n,s));h||ur(a,s),await r(await lr(n,s)+(h?"":`

`+we[n].saved),te(n,"/app#wallet",N(n,"Wallet")))}catch(d){se("message",d.message),await r(N(n,"The node is busy or offline. Try again soon.")).catch(()=>{})}}async function hi(t){let e=String(t.data||"").slice(2),a=t.message&&t.message.chat;await ee("answerCallbackQuery",{callback_query_id:t.id}).catch(()=>{}),!(!a||a.type!=="private"||!An[e])&&(xe.prepare("INSERT INTO lang VALUES(?,?) ON CONFLICT(id) DO UPDATE SET l=excluded.l").run(a.id,e),await ee("sendMessage",{chat_id:a.id,text:Pe(e),reply_markup:{inline_keyboard:[[{text:we[e].open,web_app:{url:Nn+"/?tg=1&lang="+e}}]]}}))}async function pi(){let t=await ee("getMe");se("bot @"+t.username),await ee("deleteWebhook",{drop_pending_updates:!1}),await ee("setChatMenuButton",{menu_button:{type:"web_app",text:"HTMLCOIN",web_app:{url:Nn+"/?tg=1"}}}),await ee("setMyCommands",{commands:(a=>dr.map(([n,r])=>({command:n,description:n==="help"?N(a,"Start here"):N(a,r)})))("en")});for(let a of Object.keys(we))if(a!=="en")try{await ee("deleteMyCommands",{language_code:a})}catch(n){se("commands",a,n.message)}}var hr=!1;for(let t of["SIGTERM","SIGINT"])process.on(t,()=>{hr=!0,process.exit(0)});for(;;)try{await pi();break}catch(t){se("setup",t.message),t.code===401||t.code===404?(se("The token was refused. Set it again."),await kt(3e5)):await kt(1e4)}var gi=xe.prepare("SELECT v FROM kv WHERE k=?"),fi=xe.prepare("INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v"),yt=Number((gi.get("offset")||{v:0}).v);for(;!hr;)try{let t=await ee("getUpdates",{offset:yt,timeout:50,allowed_updates:["message","callback_query"]},65e3);for(let e of t){if(yt=e.update_id+1,fi.run("offset",String(yt)),e.callback_query)try{await hi(e.callback_query)}catch(a){se("choice",a.message)}if(e.message)try{await ui(e.message)}catch(a){se("send",a.message)}}}catch(t){se("poll",t.message),await kt((t.wait||5)*1e3)}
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
