// Text and narration are paired so the board, transcript and local voice share a cue.
const clips = [
  ['Launch & trajectory', [
    ['Ball ko ek angle par throw karo. Woh aage bhi jaati hai aur upar bhi. Dono motions ko saath dekho, toh ek curved path milta hai. Isi ko projectile motion kehte hain.', 'Throw a ball at an angle. It moves forward and upward at the same time. Their combination under gravity gives a curved path called a projectile trajectory.'],
    ['Yahan air resistance ignore karenge. Gravity sirf neeche lagti hai. Launch aur landing ki height same rakhi hai. Experiment mein angle change karke dekho.', 'We neglect air resistance. Gravity acts downward. Launch and landing are at the same height. Change the angle in Experiment to compare paths.']
  ]],
  ['Velocity components', [
    ['Launch speed ko u aur angle ko theta bolte hain. Horizontal part ke liye u times cos theta, aur vertical part ke liye u times sin theta lenge.', 'Call the launch speed u and the angle theta. The horizontal component is u cos theta and the vertical component is u sin theta.'],
    ['Angle zero socho. Poori velocity horizontal hai, aur vertical part zero hai. Isi check se yaad rahega ki sine kahan lagana hai.', 'Set the angle to zero as a check. All the velocity is horizontal, so the vertical component must vanish. That tells us where the sine goes.']
  ]],
  ['Equations of motion', [
    ['Horizontal acceleration zero hai. Isliye horizontal distance ke liye horizontal velocity ko time se multiply karo. Ab vertical direction ka kya hoga?', 'Horizontal acceleration is zero. Multiply the constant horizontal velocity by time to get horizontal displacement. How does the vertical displacement change?'],
    ['Up positive lenge. Gravity ka acceleration minus g hai, isliye height mein half g times time squared subtract hota hai. Dono equations mein time same hai.', 'Choose upward as positive. Gravity gives acceleration minus g. Subtract half g times time squared from the upward displacement. Use the same time on both axes.']
  ]],
  ['Maximum height', [
    ['Highest point par sirf vertical velocity zero hoti hai. Ball abhi bhi aage move kar rahi hai. Gravity bhi abhi neeche hi lag rahi hai.', 'At the highest point only the vertical velocity vanishes. The ball still travels forward, and gravity still acts downward.'],
    ['Vertical velocity ko zero rakho. Peak ka time milega, initial vertical velocity divided by g. Is time ko height ki equation mein rakho, toh maximum height milti hai.', 'Set vertical velocity to zero. Time to the peak equals the initial vertical velocity divided by g. Substitute it into the vertical equation to find maximum height.']
  ]],
  ['Time of flight & range', [
    ['Landing pe height phir zero hai. Time zero wala root launch hai. Doosra root landing ka time hai, jo peak ke time ka double hai. Ye tabhi chalega jab heights same hon.', 'Set height to zero again. The first root is launch. The second gives landing time, twice the time to peak for equal launch and landing heights.'],
    ['Range ke liye horizontal velocity ko total time se multiply karo. Double angle identity se sine of two theta milega. Fixed speed pe forty five degrees try karo. Range maximum hai?', 'Range equals horizontal velocity times flight time. The double angle identity gives sine of twice the angle. Try forty-five degrees at fixed speed. Is the range greatest there?']
  ]],
  ['Worked example', [
    ['Ab speed twenty metres per second aur angle thirty degrees lo. Gravity ten maan lo. Initial vertical speed ten hai. Peak tak ek second lagega. Height khud calculate karo.', 'Take twenty metres per second at thirty degrees, with gravity ten metres per second squared. The upward component is ten, giving one second to the peak. Predict the height.'],
    ['Height five metres hai. Total time two seconds. Horizontal speed ten root three hai, toh range twenty root three metres hogi. Ab practice mein ek naya angle solve karo.', 'Height is five metres. Flight time is two seconds. Horizontal speed is ten root three, so the range is twenty root three metres. Now try a different angle in practice.']
  ]]
]
const help = [
  ['Why a curved path?', /curv|path|parabol|trajectory|projectile|motion|air|shape|tedh/i, 'Horizontal speed constant hai. Vertical velocity changes by −g every second. Replace t by x/uₓ in y = uᵧt − gt²/2. The negative x² term gives a downward parabola. This assumes no air resistance.', 0],
  ['Why cos and sin?', /cos|sin|component|horizontal|vertical|angle|theta|split|direction/i, 'θ horizontal se measure kiya hai. Right triangle mein adjacent side u cos θ aur opposite side u sin θ hai. At θ = 0°, these become u and 0. With no horizontal force, uₓ stays constant.', 1],
  ['Where does t² come from?', /square|squared|²|t2|equation|half|negative|minus|gravity|acceleration|formula|\bg\b/i, 'Up positive hai, so aᵧ = −g. After t seconds, vᵧ = uᵧ − gt. Average vertical velocity is uᵧ − gt/2. Multiply by t to get y = uᵧt − gt²/2. If you replace t with x/uₓ, the whole fraction is squared.', 2],
  ['Why is vᵧ zero at the top?', /zero|top|peak|height|apex|highest|ruk|upar|stop|max|vᵧ/i, 'Peak par ball rise karna band karti hai, phir descend karti hai. The vertical velocity passes through zero. Horizontal velocity stays u cos θ and acceleration stays downward. With t = uᵧ/g the height is uᵧ²/(2g).',3],
  ['Why 45° for maximum range?', /45|range|distance|flight|landing|time|duration|double|far|door/i, 'Same height par T = 2u sin θ/g. Multiply by u cos θ to get R = u² sin(2θ)/g. Sine reaches 1 at 90°, so θ = 45°. Try 35° and 55° in Experiment. They give equal ranges. Different landing heights change this result.',4],
  ['Explain the example', /example|20|30|root|speed|numerical|answer/i, 'At 20 m/s and 30°, uᵧ = 10 m/s and uₓ = 10√3 m/s. With g = 10 m/s², peak time is 1 s, height is 10 − 5 = 5 m and flight time is 2 s. Range is 20√3 m.',5]
]
// Prompt, choices, correct index, hint, explanation, clip, level.
const bank = [
 ['A ball leaves at 20 m/s, 30° above horizontal. What is its initial upward speed?', ['10√3 m/s','10 m/s','20 m/s','5 m/s'],1,'Use the side opposite the angle.','20 sin 30° = 20 × ½ = 10 m/s.',1,0],
 ['At the top of an angled flight to the right, what is zero?', ['Horizontal velocity','Speed','Vertical velocity','Acceleration'],2,'Look at the tangent at the peak.','The tangent is horizontal. Gravity continues downward and the horizontal component stays positive.',3,0],
 ['The launch components are 12 m/s right and 5 m/s up. Find the launch speed.', ['17 m/s','13 m/s','7 m/s','60 m/s'],1,'Combine perpendicular components as a right triangle.','√(12² + 5²) = √169 = 13 m/s.',1,0],
 ['A projectile starts at 15 m/s upward. How long does it take to reach the peak?', ['3 s','0.75 s','1.5 s','2 s'],2,'Use vᵧ = 0 at the peak.','15 − 10t = 0, so t = 1.5 s.',3,0],
 ['A ball starts with components (8, 10) m/s. Find the level-ground range.', ['16 m','8 m','24 m','10 m'],0,'The time up is half the total flight time.','T = 2 × 10/10 = 2 s. Range = 8 × 2 = 16 m.',4,1],
 ['A ball leaves a 20 m ledge horizontally at 8 m/s. How far from the base does it land?', ['32 m','20 m','16 m','8 m'],2,'Solve 20 = gt²/2 before moving horizontally.','The positive time is 2 s. Horizontal displacement = 8 × 2 = 16 m.',2,1],
 ['For initial velocity (6, 15) m/s, at which times is the ball 10 m above launch?', ['1 and 3 s','1 and 2 s','2 and 4 s','Only 1.5 s'],1,'Set y equal to 10 and keep both positive roots.','15t − 5t² = 10 gives (t − 1)(t − 2) = 0. The ball crosses once in each direction.',2,1],
 ['Which angle has the same range as 35° at the same speed on level ground, apart from 35° itself?', ['65°','45°','55°','70°'],2,'Compare sin 70° with sin 110°.','The complementary angle is 90° − 35° = 55°. Their doubled angles have equal sine.',4,1],
 ['For components (10, 20) m/s, what is y at x = 30 m?', ['20 m','10 m','30 m','15 m'],3,'Use x to find the time first.','t = 3 s. Thus y = 20 × 3 − 5 × 9 = 15 m.',2,1],
 ['At a launch speed of 20 m/s, what is the largest possible level-ground range?', ['40 m','20 m','80 m','10 m'],0,'The largest possible sine is 1.','Rₘₐₓ = u²/g = 400/10 = 40 m at 45°.',4,1],
 ['A ball at 45° passes through (8,2) m. Is it rising or falling there?', ['Rising','At the top','Falling','Impossible'],2,'Write y = x tan θ − bx². Find b, then the tangent slope.','b = (8 − 2)/64. Slope = 1 − 2b × 8 = −0.5. With positive horizontal velocity this means falling.',2,2],
 ['A ball peaks at (12,3) m. Find tan θ.', ['1/4','1/2','2','1'],1,'For y = Tx − bx² the slope vanishes at the peak.','T = 2bX and Y = TX − bX² = TX/2. Thus T = 2Y/X = 1/2.',3,2],
 ['Two equal-speed launches at distinct angles have equal level ranges. Their flight times are 2 s and 6 s. Find the range.', ['30 m','120 m','60 m','80 m'],2,'Each horizontal component equals the other launch’s initial vertical component.','The angles are complementary. R = (gT₂/2)T₁ = 10 × 6 × 2 / 2 = 60 m.',4,2],
 ['The launch components are (8, 10) m/s. At the apex gravity changes from 10 to 2.5 m/s². What is the range?', ['24 m','16 m','40 m','32 m'],0,'Find the original peak height, then use the new gravity for the descent.','The apex is 5 m high at 1 s. Descent takes √(10/2.5) = 2 s, so range = 8 × 3 = 24 m.',3,2],
 ['A rising projectile passes through (10,3) m. Which interval must contain tan θ for a finite launch speed?', ['0 to 0.3','0.6 to 1','Above 1','Strictly between 0.3 and 0.6'],3,'In y = Tx − bx², require both b > 0 and slope > 0.','b = (10T − 3)/100 > 0 requires T > 0.3. The local slope is 0.6 − T, so T < 0.6.',2,2]
]
