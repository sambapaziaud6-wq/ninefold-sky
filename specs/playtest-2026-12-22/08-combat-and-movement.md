# 08 · Fighting on your feet: no sliding, kicks, punching down, damage to the world; crouch, prone and climbing poses

Source: Samba, 2026-12-22: "when I'm boxing I slide on the ground while running ... you can push yourself forward to box, but you cannot box and slide", "I can't kick", "I can only punch upwards or straight, I cannot punch down to the ground", "I'm not seeing damage on nature when I hit a tree", "my button is not aiming at the right direction", "when I'm crouching and walking I have a weird stance", "why is my head up while I'm lying on my stomach", "the way I climb is weird", "normally when I jump I should be able to hold the tree and climb".

This follows Samba's standing rule of 2026-12-20: copy how proven games do each mechanic, then polish. It builds on `game-dynamic-world` (destruction sizes) and `game-mountains` (climb rules).

References: Sifu, Absolver and Sleeping Dogs (hand-to-hand with planted feet and authored steps), God of War 2018 and For Honor (attacks driven by root motion; movement locked during the strike), the Batman Arkham games (soft lock-on that turns and carries you to the target), Zelda: Breath of the Wild and Genshin Impact (jump at a surface to grab and climb), Assassin's Creed (hands and feet placed on holds), The Last of Us Part II (prone and crouch movement), Red Dead Redemption 2 and Teardown (the world reacts to hits).

## 1. How real footwork works, and the rule for the game

A punch gets its power from the ground: the rear foot pushes, hips and shoulders turn, the front foot is planted when the fist lands. A fighter moves, plants, strikes, then moves again. A "running punch" is one long last step that lands as the fist arrives. Feet never glide while the body strikes.

**Rule: during an attack the character is moved by the attack animation, not by the movement stick.**

| Phase | Share of the clip | Movement |
|---|---|---|
| Start-up | first 15 to 25% | stick movement fades to zero within 0.08 s; the character may turn up to 45° toward the target or the stick |
| Step and strike | to about 50% | the animation's own step carries the body forward (jab 0.15 m, cross 0.3 m, lunge punch 0.6 m, front kick 0.4 m). The supporting foot is locked to the ground |
| Recovery | to 70% | no travel |
| Cancel window | from 70% | the stick, a dodge or the next attack takes over; chaining the next punch keeps the stance |

**Attacks while running.** If speed is above 3 m/s when the button is pressed, play a dedicated running attack: a leaping straight punch or flying knee that covers 1.2 to 2 m in the air and lands planted, with at most 0.3 m of visible skid plus dust. Sprinting gives a longer version (shoulder charge or flying kick, 2.5 to 3.5 m). There is no case where the normal standing punch plays while the legs keep running.

**Reach help.** If a target is within 2.5 m and within 30° of where you face, the attack turns to it and stretches or shortens its step by up to 0.5 m so the hit connects (Arkham-style soft lock). Beyond that you hit air.

### Unity build
- Attack clips keep root motion. `OnAnimatorMove` applies `animator.deltaPosition` through `CharacterController.Move` and adds gravity. While `isAttacking`, the locomotion script writes no velocity. This is the usual cause of the slide: both the stick velocity and the clip run together, or the clip has no root motion and the legs play "in place" while velocity carries the body.
- Upper-body-only attack layers over a running lower body are removed for melee. They are what makes boxing look like skating.
- Foot lock: clips carry `LeftFootLock` and `RightFootLock` curves; when the curve is 1, foot IK pins that foot to its world position.
- Animator: a `Combat` sub-state machine with `Jab, Cross, Hook, Uppercut, LowPunch, GroundPunch, FrontKick, RoundKick, LowKick, SideKick, Stomp, RunPunch, RunKick, JumpKick`, each with events `HitStart`, `HitEnd`, `CancelOpen`.
- Clips: from Mixamo (Samba signs in) or a licensed fighting pack; all retargeted to the player rig with root motion baked on XZ.

## 2. Kicks

- **Buttons.** Keyboard and mouse: left click punch, right click block, `F` kick. Gamepad: `X` punch, `Y` kick, `LB` block, `B` dodge, `A` jump. Shown in the controls page and in the first fight tutorial.
- **Set.** Front kick (pushes back 1.5 m), round kick (wide, hits two), low kick (slows the target), side kick after a punch chain (knockdown on weaker targets), jump kick in the air, stomp on a target lying down.
- **Chains.** Punch, punch, kick and kick, punch as the two starter chains. Arts keep their own inputs.
- Kicks hit 20% harder than punches, reach 0.3 m farther, and recover 0.15 s slower. Basic kicks cost no energy (`04-energy-and-xp.md`).

## 3. High, middle and low strikes

The strike height follows what you aim at, so you can hit a rabbit, a fallen enemy or the ground.

- **With a target** (soft lock or lock-on): the game picks the height from where the target's hurtbox is relative to your chest. Above shoulder: high (uppercut, high kick). Chest to hip: middle. Below hip: low (downward hammer-fist, low hook, low kick). On the ground under 0.4 m: kneeling ground punch or stomp.
- **Without a target:** camera pitch decides. Looking up more than 20°: high. Looking down more than 20°: low. Looking down more than 45°: ground punch at the spot under the crosshair, up to 1.2 m ahead.
- The arm or leg is bent toward the exact point with IK within ±25° of the clip, so it lands where you look.
- While crouched, attacks are low by default. While prone you can roll or get up, not strike.

**Aiming ranged attacks and arts** (Samba: "not shooting at what I want"). The aim point is where a ray from the camera through the crosshair first hits (up to 200 m). The projectile leaves the hand or weapon and flies to that point. It must not fly along the character's forward. On a gamepad, slight aim help toward a target within 3° of the crosshair. A small crosshair is always shown in first person and while aiming in third person.

## 4. Hits that land, and the world reacting

**Hit detection.** Between `HitStart` and `HitEnd` the game sweeps a capsule along the path of the fist, foot or blade each frame against the `Hurtbox` and `Breakable` layers. Each target is hit once per attack. Every creature has hurtboxes (see `06-wildlife.md`, section 8).

**Feel.** On a hit: 0.05 to 0.1 s of hit-stop, a small camera kick, an impact sound by material, the target flinches or staggers by weight, blood or dust at the point.

**Damage to nature and things**, scaling with strength and level as in `game-dynamic-world`:

| Target | Low level | Mid level | High level |
|---|---|---|---|
| Tree trunk | leaves fall, branches shake, bark chips, your knuckles hurt (1 damage to you without body tempering) | dent, cracks, sap; a trunk under 20 cm snaps after a few hits | trunks split and fall with real weight; a strike can pass through |
| Bush, bamboo, reeds | bends, leaves fly | snaps | cleared in a wide arc |
| Ground punch or stomp | dust puff, a 0.3 m crack mark on soil | 0.5 to 1 m crater with a raised rim, stones jump | craters as in the destruction table |
| Rock | nothing, it hurts | cracks, chips fly | breaks into pieces |
| Wood fence, crate, door | shakes, splinters | breaks | bursts |
| Water | splash | column of spray | parts for a moment |

Trees and rocks have health by size. Marks stay (saved with the world) and plants regrow by the regrowth rules. Arts add their own element effects (burn, freeze, cut).

## 5. Crouch, prone, climbing

**Crouch-walk.** Use a real crouch-walk cycle: knees bent, back leaning forward about 30°, head up looking ahead, arms low and loose, step length 0.45 m, speed 1.6 m/s. Capsule height 1.1 m. Likely cause of the odd stance now: the standing walk plays with a lowered hip, or an upper-body layer keeps the standing spine. Fix: a separate crouch blend tree (idle, forward, back, strafe), spine aim offset limited to ±15°.

**Prone.** Lying still: chest and chin on the ground, head resting or turned to one side, arms folded near the head. Head lifts only when you move (low crawl: elbows and knees, 0.8 m/s) or aim. Likely cause of the raised head now: the head look-at IK that makes the character look where the camera looks is still on while lying down, or the idle used is a "crawl ready" pose. Fix: look-at weight 0 when prone and idle, 0.3 when crawling; a real lying idle; capsule replaced by a low box 0.4 m high along the body; the body tilts to the ground slope.

**Climbing, general.** Hands and feet reach for the surface with IK and move one limb at a time (left hand, right foot, right hand, left foot). The body stays 0.25 m from the wall, hips move before shoulders, speed 0.8 m/s up, 1.2 m/s sideways and down. Reaching a ledge plays a pull-up and mantle. No floating upright slide up a wall.

**Jump to grab** (Breath of the Wild, Genshin). While in the air, if a climbable surface is within 0.6 m in front and you are holding forward, you grab it automatically. Without holding forward, a "Climb" prompt appears for the moment you are in reach. Dropping: crouch button. Jumping off: jump button with the stick away from the wall.

**Trees.**
- Trunk up to 0.5 m across: shimmy climb with arms and legs wrapped around it.
- Wider trunks: climb the bark like a wall if rough (most are), with holds.
- Branches thicker than 12 cm are ledges: hang, pull up, stand, walk along with balance, jump to the next. Thin branches bend and can break under you.
- Every tree trunk and thick branch carries the `Climbable` tag and a climb collider. See bug B12 for why trees stopped working.

**Limits** stay as in `game-mountains` (slope bands, skill, energy from `04-energy-and-xp.md`). Climb mode ends by itself when you stand on ground flatter than 30°.

## 6. Tests

1. Sprint and press punch: a leaping punch that lands planted. No skating at any speed.
2. Hold forward and tap punch five times: five steps of 0.15 to 0.3 m, feet planted on each hit.
3. Press kick: a kick comes out, on keyboard and on the controller. Punch, punch, kick chains.
4. Look down and punch: the fist hits the ground and raises dust. Punch a rabbit: it connects.
5. Punch a young tree 5 times at mid level: it cracks and falls.
6. Aim a fireball at a far rock with the crosshair: it hits that rock.
7. Crouch-walk, lie down, crawl, stand: each pose reads as natural; the head rests when lying still.
8. Jump at a tree holding forward: you grab and climb, reach a branch, stand on it.
