// Alternative wording for optional clauses that can also become Visual edits.
const phraseDrafts = {
  'by special delivery': 'in a torn envelope',
  'without a plan': 'in a hurry',
  'for growing roses': 'for my garden',
  'in her old car': 'on the first bus',
  'over a pot of tea': 'over lunch',
  'just before breakfast': 'late at night',
  'on the big screen': 'in the main hall',
  'in the front row': 'near the door',
  'on its back': 'in a puddle',
  'in the middle of the night': 'on a winter evening',
  'in the back of her car': 'in a bag',
  'in his shirtsleeves': 'in a suit',
  'under a newspaper': 'under a blanket',
  'with a piece of bread': 'with some crumbs',
  'put down her knitting and': 'looked up and',
  'on a paper napkin': 'on the bill',
  'with both hands': 'in the dark',
  'in their white hats': 'in blue coats',
  'a handful of': 'a bag of',
  'in the middle of the road': 'in our path',
  'at least': 'just over',
  'very seriously': 'to heart',
  'in her long white dress': 'in her veil',
  'from a little book': 'from a manual',
  'between two boards': 'in the wood',
  'with my free hand': 'with both hands',
  'in a faded cap': 'in a straw hat',
  'on the back of a receipt': 'in my diary',
  'rather crossly': 'in a whisper',
  'of imaginary countries': 'of distant islands',
  'running all the way': 'winding slowly',
  'beside a stone wall': 'under a tree',
  'with great interest': 'with some suspicion',
  'as a souvenir': 'as a gift',
  'and address': 'and age',
  'almost exactly': 'a little',
  'a moment later': 'ten minutes later',
  'lying perfectly still': 'in the mud',
  'on every front door': 'on each door',
  'in full bloom': 'in late spring'
};

// Each journey has a paired opening and ending. Encounters can occur in any order.
// Each paragraph offers three [additions] and three [original|replacement] edits.
function generateStory(pick, shuffle, previous) {
  const town = pick(['Bellwick', 'Greyhaven', 'Port Rowan', 'Redwater', 'Lark Bay', 'Eastmere', 'Salt End', 'Longford']
    .filter(name => name !== previous?.town));
  const friend = pick(['Nora', 'Mira', 'Cleo', 'Liv', 'Ruth', 'Ada']);
  const day = pick(['Monday', 'Tuesday', 'Thursday', 'Friday']);
  const weather = pick(['rain', 'mist', 'fog', 'drizzle']);
  const routes = [
    {
      name: 'The Piano',
      start: `My aunt left me a [grand|blue] piano in a town called ${town}.
The letter arrived [by special delivery ]on ${day} morning.
I had until the [end|close] of the week to collect it before
the house came down.[ I had never played a note in my life.]
My friend ${friend} had a [truck|van] and a weakness for lost
causes. We set off [without a plan ]after breakfast.`,
      end: `At ${town} we found the house [empty|bare] except for
the piano.[ There was no way it would fit through the door.]
We sat on the [bench|stool] and tried a few chords together.
Then ${friend} went outside [with a pot of paint ]and drew
a [large|huge] cross on the wall. The demolition crew agreed
to start there[ first thing in the morning].`
    },
    {
      name: 'The Double',
      start: `On ${day} I saw my [face|portrait] in the morning paper.
I had apparently won a prize [for growing roses ]in ${town}.
I had never been there. My [friend|neighbour] ${friend} knew
the photographer[ from her days at art school]. She called
him up and arranged a [meeting|reunion] with my double.
We left [in her old car ]before I could change my mind.`,
      end: `The [winner|gardener] met us at the gates of ${town}.
She looked [exactly ]like me until she took off her glasses.
Then she looked like my [aunt|mother]. We compared family
trees [over a pot of tea ]and found no connection at all.
We did discover a [shared|mutual] dislike of roses. She grew
them [purely ]to annoy the man who lived next door.`
    },
    {
      name: 'The Last Screening',
      start: `The [cinema|theatre] in ${town} was closing for good.
On ${day} the owner rang [just before breakfast ]to say
he had found a [film|reel] my father had shot as a boy.
He offered to show it [on the big screen ]one last time.
I called my [friend|cousin] ${friend} and we borrowed a car
from the garage[ where she worked on weekends].`,
      end: `We reached ${town} as the [lights|lamps] came on.
The owner had saved us two seats [in the front row ]and
a bag of [sweets|toffees]. The screen filled with a close
view of a beetle [on its back ]trying to turn itself over.
After nine [long|agonising] minutes a small finger came
into view and helped it.[ I knew that crooked nail.]`
    },
    {
      name: 'The Missing Bell',
      start: `Somebody stole the [brass|bronze] bell from our village
school [in the middle of the night ]thirty years ago.
On ${day} a [parcel|package] arrived from ${town} with
the clapper inside.[ My name was on the wrapping paper.]
${friend} and I had been the [last|only] children to ring it.
We put it [in the back of her car ]and went to investigate.`,
      end: `At the [address|house] in ${town} we found our old
headmaster [in his shirtsleeves ]polishing the bell.
He had [taken|borrowed] it to get a crack repaired and
never found [quite ]the right moment to bring it back.
We fitted the clapper and gave the rope a [pull|tug].
Every dog [within half a mile ]began to sing.`
    }
  ];
  const route = pick(routes.filter(item => item.name !== previous?.name));
  const scenes = [
    `A [flock|crowd] of geese had taken possession of the road.
Their keeper was asleep [under a newspaper ]in a deck chair.
We tried the [horn|hooter] and the geese answered in kind.
${friend} got out [with a piece of bread ]and led them away.
The keeper opened one [eye|eyelid] as we passed his chair.
"Same time tomorrow?" he asked[ with a hopeful smile].`,

    `We stopped at a [little|tiny] cafe to ask about the bridge.
The woman behind the counter [put down her knitting and ]said
it was [open|passable] if we had a good head for heights.
She drew a second route [on a paper napkin ]for cowards.
We thanked her and took the [long|scenic] way around.
I still have that napkin[ in the pocket of my coat].`,

    `A [strange|curious] noise began to come from under my seat.
I felt around [with both hands ]and brought up a small clock
with a [silver|gold] face and a picture of a sailing ship.
Every hour [on the hour ]it played a little tune and fired
a [tiny|miniature] cannon. We set it on the dashboard where
we could watch the sailors [in their white hats ]salute.`,

    `We bought a [bag|basket] of apples from a roadside stall.
The farmer threw in [a handful of ]walnuts and a warning
about the [bend|curve] beyond the mill. We took it slowly.
There [in the middle of the road ]stood a kitchen sink.
A [thin|skinny] man in blue overalls was looking down the
plug hole.[ We decided against asking him why.]`,

    `A sign on a [fence|gate] offered free lessons in dancing.
We had [at least ]an hour to spare and two left feet each.
Our [teacher|instructor] was a boy of about twelve who took
his responsibilities [very seriously ]and counted aloud.
When we left he gave us a [card|certificate] saying we had
attended.[ He was careful to make no other claims.]`,

    `Near a [stand|grove] of poplars we came upon a wedding.
The bride [in her long white dress ]was changing a tyre.
The groom was holding a [bunch|bouquet] of yellow flowers
and reading the instructions [from a little book ]aloud.
${friend} lent them a [pump|jack] and I held the flowers.
That is how I came to be [in the front row ]in the photo.`,

    `For a [mile|kilometre] or two we followed a travelling zoo.
Through a gap [between two boards ]in the back of a wagon
I could see a [pair|couple] of bright eyes watching us.
I waved [with my free hand ]and the creature waved back.
It turned out to be the [driver|keeper] eating a sandwich.
He offered us half[ when we stopped at the lights].`,

    `We pulled over to watch a [boat|barge] go through a lock.
The captain [in a faded cap ]was making soup on the deck.
As the water [rose|climbed] we could smell the onions and
then the garlic.[ We had skipped lunch that day.]
We were [hungry|ravenous]. He passed us two bowls on the
end of a pole[ and waited for us to finish].`,

    `The radio picked up a [voice|whisper] reading out numbers.
We wrote them down [on the back of a receipt ]in case they
were [important|significant]. After a while a second voice
asked [rather crossly ]if anyone had seen the blue towel.
We had been listening to a [local|nearby] swimming lesson.
The numbers were the lengths[ the children had swum].`,

    `At a [small|quiet] petrol station we met a man who sold
maps [of imaginary countries ]from the boot of his car.
I bought a [beautiful|lovely] one with a lake in the middle
and a railway [running all the way ]around the shore.
${friend} named the [capital|city] after her first dog.
We spent the next mile [or two ]planning a holiday there.`,

    `A [thick|heavy] curtain of ${weather} came down across the fields.
We parked [beside a stone wall ]and waited for it to lift.
A [horse|pony] put its head through the open window and
examined the controls [with great interest ]for a while.
It left a [wet|damp] print on the glass and a single strand
of hay [as a souvenir ]on the passenger seat.`,

    `There was a [fair|market] in the square of a village whose
name I missed.[ We followed the sound of a fiddle inside.]
A [woman|girl] was selling jars of honey with labels that
gave the name [and address ]of each queen bee. We chose
a [jar|pot] from a colony that lived above a bakery.
It tasted [almost exactly ]like burnt sugar and toast.`,

    `We had to [stop|wait] at a level crossing while a freight
train went by.[ I started counting the wagons out loud.]
Each carried a [single|solitary] tree with its roots wrapped
in canvas.[ The branches brushed against one another.]
"Imagine buying a [forest|wood] by the yard," said ${friend}.
We watched the last tree [slowly ]disappear into a tunnel.`,

    `A [boy|child] at a bus stop held up a piece of cardboard.
It said PLEASE HONK[ in very large green letters]. We did.
He made a [mark|tick] in a notebook and gave us a thumbs
up.[ His sister was watching from across the road.]
She held up a [second|smaller] sign as we went past her.
It said PLEASE DON'T[ in equally large red letters].`,

    `We found a [camera|tripod] on the verge beside a field.
Its owner emerged [a moment later ]from a drainage ditch
with a [broad|wide] grin and a streak of mud on his nose.
He had spent the morning [lying perfectly still ]waiting
for a [rare|shy] bird to land on a post. It landed there
while he was [busy ]telling us about it.`,

    `The road took us past a [row|line] of abandoned cottages.
Someone had painted [on every front door ]a picture of
the [view|scene] you might have seen from the back window.
One showed a garden [in full bloom ]and a pair of boots.
Another showed the [sea|ocean]. We walked around the back
to check.[ There was nothing there but a field of beans.]`
  ];
  // Change which wording is in the first draft as well as which scenes appear.
  const chapters = shuffle(scenes).slice(0, 10).map(scene =>
    scene.replace(/\[(\w+)\|(\w+)\]/g, (pair, first, second) =>
      pick([pair, '[' + second + '|' + first + ']'])));
  const draft = [route.start, ...chapters, route.end].join('\n\n');
  const name = route.name;
  const title = name + ' · ' + town;
  return { town, name, title, draft };
}
