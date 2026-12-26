import{L as e,l as t,n,r}from"./library-CVIDk_Ss.js";var i=[`citrus`,`fresh`,`aromatic`,`green`,`fruity`,`floral`,`spice`,`gourmand`,`resin`,`woods`,`musk`,`leather`],a=[[46,78,82,74,66,78,72,56,68,78,74,62],[78,48,72,74,62,66,52,38,50,74,78,48],[82,72,48,70,52,66,66,50,64,80,66,72],[74,74,70,48,64,74,52,36,54,74,66,64],[66,62,52,64,46,80,62,72,64,66,74,62],[78,66,66,74,80,54,68,62,74,80,82,70],[72,52,66,52,62,68,48,78,80,78,58,76],[56,38,50,36,72,62,78,50,78,74,70,72],[68,50,64,54,64,74,80,78,50,82,72,80],[78,74,80,74,66,80,78,74,82,52,78,80],[74,78,66,66,74,82,58,70,72,78,44,68],[62,48,72,64,62,70,76,72,80,80,68,48]],o=(e,t)=>e<t?`${e}|${t}`:`${t}|${e}`,s=e=>r.get(e)?.kind===`note`,c=new Map,l={s:2,g:1,j:0};for(let e of`geranium: lavender 97 s, cedar 88 s, moss 90 s, rose 80 j, clary-sage 82 g, patchouli 80 j, mint 72 j, bergamot 80 j, black-pepper 74 j
ylang: aldehydes 95 s, jasmine 88 s, sandalwood 84 j, vetiver 76 g, cardamom 78 g, cypress 68 g, bergamot 80 g, lavender 70 g, vanilla 80 j, coconut 80 j, rose 80 j, clove 74 j
aldehydes: jasmine 88 s, rose 84 j, iris 84 j, white-musk 82 j, sandalwood 78 j, lily-of-the-valley 80 j, white-tea 76 g, soap 78 j, vetiver 70 j
moss: carnation 93 s, lemon 92 s, amber 84 s, jasmine 88 s, sandalwood 82 s, cedar 86 s, lavender 90 s, rose 86 s, bergamot 94 g, labdanum 93 g, tonka 88 g, vetiver 82 g, patchouli 86 g, vanilla 42 s, galbanum 80 j, leather 82 j, peach 82 j, plum 78 j
orris-root: amber 90 s, sandalwood 91 s, jasmine 90 s, bergamot 88 s, musk 88 s, white-musk 88 s, rose 89 s, violet 88 j, suede 88 j, carrot-seed 78 j, vetiver 82 j, cedar 82 j, leather 84 j, violet-leaf 78 j
amber: coriander-seed 84 s, musk 90 s, white-musk 86 s, jasmine 88 s, lemon 84 s, neroli 86 s, bergamot 88 s, rose 88 s, cedar 85 s, vanilla 92 g, tonka 88 g, sandalwood 90 g, patchouli 88 g, labdanum 92 g, benzoin 90 g, plum 84 g, coffee 80 g, saffron 86 j, cinnamon 84 j, frankincense 84 j, tobacco 85 j, oud 86 j, cardamom 80 j, orange-blossom 82 j
sandalwood: coriander-seed 83 s, neroli 85 s, jasmine 89 s, lemon 80 s, rose 92 g, white-musk 86 g, vanilla 88 g, coconut 88 g, fig 87 g, plum 82 g, pear 78 g, gardenia 84 g, peony 78 g, heliotrope 84 g, frankincense 84 g, clary-sage 78 g, hazelnut 80 g, cardamom 86 j, iris 88 j, violet 82 j, saffron 84 j, tuberose 82 j, milk 84 j, bergamot 80 j, black-pepper 76 j, cinnamon 76 j, amyris 58 j
jasmine: lily-of-the-valley 90 s, musk 90 s, white-musk 88 s, rose 92 s, violet 84 s, cedar 82 s, mint 78 s, neroli 82 s, bergamot 88 g, patchouli 82 g, tuberose 86 g, gardenia 82 g, freesia 80 g, blackcurrant 80 g, hazelnut 68 g, orange-blossom 87 j, peach 82 j, sambac-jasmine 50 j, green-tea 84 j, black-tea 80 j, labdanum 78 j, leather 76 j, mandarin 82 j, vetiver 78 j, honey 76 j, coffee 74 j, civet 74 j
lily-of-the-valley: tuberose 84 s, musk 86 s, white-musk 87 s, rose 88 s, freesia 85 g, lilac 82 j, hyacinth 80 j, bergamot 80 j, green-apple 76 j, violet-leaf 80 j, dew 80 j, cyclamen 78 j, sandalwood 76 j
vanilla: orchid 88 s, musk 84 s, white-musk 84 s, vetiver 82 s, tonka 90 g, coffee 90 g, tobacco 93 g, rum 90 g, coconut 88 g, raspberry 84 g, heliotrope 88 g, plum 84 g, gardenia 78 g, mango 78 g, hazelnut 84 g, fig 78 g, rose 82 g, almond 86 g, caramel 85 j, cacao 87 j, cinnamon 87 j, cherry 85 j, black-cherry 87 j, lavender 88 j, orange-blossom 86 j, benzoin 86 j, saffron 84 j, sweet-orange 82 j, bourbon 88 j, cardamom 82 j, black-pepper 78 j, sea-salt 78 j, patchouli 84 j, frankincense 80 j, milk 82 j, pear 80 j, strawberry 78 j, leather 82 j, pistachio 84 j, maple-syrup 78 j, chai 82 j
melon: peach 86 s, cucumber 80 j, marine 82 j, mint 74 j, watermelon 58 j, freesia 76 j, lily-of-the-valley 76 j
lemon: neroli 90 s, cedar 82 s, rosemary 87 j, lavender 85 j, basil 84 j, mint 82 j, lemon-verbena 74 j, vetiver 82 j, white-musk 82 j, ginger 84 j, green-tea 85 j, sea-salt 82 j, juniper 82 j, thyme 80 j, pear 78 g, meringue 80 j, orange-blossom 85 j, black-tea 82 j, cardamom 82 j, frankincense 80 j, sugar 74 j
musk: vetiver 84 s, rose 85 j, amber 90 s, patchouli 80 j, sandalwood 84 g, white-musk 50 j, ambrette 60 j, tea-rose 78 j
white-musk: fig 85 g, freesia 84 g, peony 86 g, pear 84 g, lychee 82 g, vetiver 80 s, rose 86 g, gardenia 82 g, white-tea 86 g, green-tea 82 g, seaweed 74 g, marine 80 g, iris 87 j, clean-cotton 86 j, orange-blossom 85 j, violet 82 j, lavender 80 j, cashmere-wood 84 j, bergamot 82 j, almond 78 j, powder 80 j, rice 80 j, ambergris 80 j, cherry-blossom 82 j
rose: oud 95 g, patchouli 91 g, saffron 93 g, raspberry 90 g, lychee 91 g, peony 82 g, pear 82 g, blackcurrant 87 g, cherry 80 g, gardenia 76 g, freesia 80 g, heliotrope 80 g, mimosa 82 g, bergamot 87 g, hazelnut 68 g, violet 88 j, pink-pepper 88 j, geranium 80 j, iris 87 j, frankincense 85 j, cardamom 84 j, honey 80 j, vetiver 82 j, leather 84 j, clove 80 j, black-tea 84 j, lemon 80 j, tobacco 80 j, plum 86 j, moss 86 s, labdanum 82 j, black-pepper 78 j, cedar 80 j, artichoke 60 j, mint 72 j, incense 82 j, benzoin 78 j, turkish-delight 72 j, tonka 78 j, cumin 62 j
oud: patchouli 88 g, black-pepper 80 g, saffron 93 j, sandalwood 87 g, gardenia 72 g, plum 85 g, tobacco 86 g, cherry 80 g, vetiver 80 g, leather 88 j, frankincense 85 j, vanilla 84 j, raspberry 84 j, cardamom 82 j, labdanum 86 j, honey 78 j, bergamot 72 j, guaiac 72 j, praline 78 j, nagarmotha 86 g, amber 88 g, cinnamon 78 j, date 78 j, geranium 78 j
patchouli: bergamot 88 g, coconut 76 g, cacao 90 j, dark-chocolate 91 j, blackcurrant 88 g, cherry 80 g, peony 78 g, hazelnut 82 g, tonka 82 g, labdanum 88 g, vetiver 84 j, caramel 87 j, plum 84 j, sandalwood 82 j, cedar 82 g, mandarin 84 j, frankincense 80 j, lavender 82 j, clove 76 j, cinnamon 78 j, tuberose 74 j, violet 76 j, leather 84 j, strawberry 80 j, praline 85 j, clary-sage 78 j, incense 82 j, iris 80 j, saffron 80 j, coffee 80 j
bergamot: lavender 92 g, nutmeg 72 g, labdanum 87 g, coconut 74 g, peony 82 g, pear 82 g, blackcurrant 85 g, freesia 82 g, heliotrope 72 g, pineapple 84 g, neroli 88 s, black-tea 95 j, green-tea 87 j, vetiver 86 j, iris 85 j, tonka 85 j, cedar 82 j, cardamom 85 j, frankincense 82 j, orange-blossom 87 j, ambergris 85 j, black-pepper 83 j, marine 84 g, fig 82 j, basil 80 j, rosemary 84 j, juniper 80 j, galbanum 82 j, violet-leaf 82 j, white-tea 86 j, leather 80 j, clary-sage 82 g, sichuan-pepper 82 j, vanilla 80 j, lemon 62 j, grapefruit 62 j, tobacco 74 j
grapefruit: marine 88 g, sea-salt 86 g, seaweed 78 g, vetiver 92 j, mint 82 j, pink-pepper 85 j, ginger 84 j, rhubarb 84 j, blackcurrant 84 j, juniper 82 j, cedar 78 j, ambergris 82 j, basil 80 j, rosemary 78 j, timur-pepper 84 j, patchouli 78 j, cardamom 78 j, driftwood 80 j, sake 74 j
mandarin: seaweed 72 g, pineapple 80 g, neroli 84 j, orange-blossom 87 j, pink-pepper 82 j, cinnamon 80 j, sandalwood 78 j, cedar 76 j, tuberose 78 j, tonka 78 j, basil 82 j, cardamom 80 j, amber 80 j, osmanthus 82 j, clove 78 j, ginger 80 j, frankincense 78 j, vanilla 80 j, cacao 78 j, saffron 74 j
yuzu: pineapple 74 g, green-tea 86 j, ginger 85 j, hinoki 87 j, shiso 84 j, marine 80 j, vetiver 82 j, white-musk 78 j, cherry-blossom 76 j, sake 80 j, jasmine 78 j, sea-salt 82 j, sichuan-pepper 80 j, bamboo 80 j
bitter-orange: petitgrain 78 j, neroli 82 j, cinnamon 82 j, cedar 80 j, rosemary 80 j, ginger 82 j, frankincense 80 g, clove 82 j, dark-chocolate 86 j, whisky 82 j, vetiver 82 j, orange-blossom 82 j, cardamom 82 g, honey 76 j, leather 74 j
lime: coconut 87 g, mint 88 j, basil 85 j, ginger 86 j, vetiver 82 j, coriander-leaf 80 j, cola 82 j, rum 82 j, gin 84 j, cucumber 82 j, makrut-lime 52 j, lemongrass 72 j, sea-salt 82 j, agave 84 j
sweet-orange: cinnamon 85 j, dark-chocolate 86 j, clove 84 j, frankincense 82 g, cardamom 82 g, vanilla 83 j, gingerbread 80 j, neroli 80 j, black-tea 80 j, aniseed 72 g
neroli: petitgrain 84 j, orange-blossom 54 j, white-musk 85 j, fig 80 j, rosemary 82 j, sea-salt 80 j, honey 78 j, vetiver 80 j, lavender 82 j, cedar 78 j, coconut 76 j
sea-salt: pink-pepper 80 g, fig 84 g, lavender 78 g, cedar 82 g, amber 80 g, sandalwood 82 g, ambergris 91 j, driftwood 89 j, sage 88 j, caramel 85 j, seaweed 82 j, coconut 80 j, vetiver 82 j, juniper 80 j, rosemary 80 j, leather 72 j, ylang 74 j, tiare 82 j, heliotrope 72 j
marine: ambergris 90 g, driftwood 88 g, cedar 84 g, seaweed 82 g, sea-salt 78 j, white-tea 84 g, green-tea 80 g, rosemary 82 j, violet-leaf 82 j, lavender 78 j, cucumber 82 j, mint 78 j, juniper 80 j, vetiver 80 j, jasmine 72 j, water-lily 82 j, sage 80 j
rain: moss 85 j, vetiver 86 j, violet-leaf 85 j, patchouli 80 j, galbanum 80 j, fern 82 j, damp-earth 84 j, cedar 80 j, iris 80 j, frankincense 80 j, beetroot 62 j, fig-leaf 80 j, cypress 80 j, lichen 80 j, wet-stone 78 j
white-tea: iris 84 j, peony 82 j, cherry-blossom 85 j, ginger 80 j, pear 82 j, rose 80 j, bamboo 80 j, cedar 76 j, osmanthus 84 j
green-tea: mint 84 j, ginger 80 j, osmanthus 87 j, bamboo 82 j, cherry-blossom 80 j, rice 78 j, cedar 78 j, cucumber 80 j, fig 78 j
black-tea: tobacco 86 j, cardamom 87 j, leather 82 j, fig 80 j, honey 82 j, milk 86 j, cinnamon 82 j, osmanthus 87 j, smoke 80 j, ginger 80 j, violet 76 j, guaiac 80 j, blackcurrant 82 j, peach 82 j
lavender: tonka 94 g, clary-sage 82 g, rosemary 80 j, cedar 86 s, tobacco 85 g, vetiver 82 j, immortelle 78 g, honey 84 j, sage 72 j, leather 80 j, amber 82 j, eucalyptus 70 j, mint 76 j, iris 80 j, labdanum 78 j, black-pepper 78 j, chamomile 80 j, fern 78 j, hay 85 j, mandarin 78 j
rosemary: mint 74 j, thyme 72 j, sage 72 j, cedar 78 j, juniper 80 j, pine 80 j, olive 78 j, tomato-leaf 78 j, fig 78 j
clary-sage: cedar 80 g, cardamom 78 g, coriander-seed 76 g, leather 80 j, amber 78 j, ambergris 80 j, tobacco 78 j, black-tea 76 j, vetiver 78 j
mint: violet-leaf 78 j, cucumber 84 j, dark-chocolate 84 j, vetiver 78 j, eucalyptus 68 j, cedar 74 g, basil 72 j, tobacco 72 j, tuberose 74 j, patchouli 70 g, fig-leaf 78 j, blackcurrant 78 j, sweet-orange 74 g, rum 80 j
juniper: vetiver 85 j, cedar 82 j, pine 80 j, cypress 84 j, frankincense 80 j, black-pepper 84 j, cardamom 82 j, leather 80 j, gin 60 j, iris 76 j, cucumber 80 j, sage 80 j, birch 78 j, coriander-seed 84 j
violet-leaf: fig-leaf 80 j, cucumber 84 j, iris 82 j, leather 86 j, vetiver 82 j, freesia 78 g, cedar 80 j, galbanum 76 j, pear 78 j, suede 84 j, tomato-leaf 76 j, black-pepper 76 j
fig-leaf: fig 74 j, coconut 84 j, cedar 84 j, blackcurrant 82 j, vetiver 80 j, black-tea 76 j, cypress 82 j, iris 80 j, milk 80 j
galbanum: iris 88 j, hyacinth 87 j, jasmine 82 j, rose 80 j, vetiver 82 j, blackcurrant-bud 80 j, narcissus 84 j, leather 80 j, frankincense 78 j, violet 76 j, orris-root 87 j
blackcurrant: fig 85 g, peony 85 g, cedar 78 g, sandalwood 76 g, pear 82 g, grapefruit 84 j, violet 82 j, raspberry 70 j, vetiver 76 j, champagne 80 j, leather 78 j, ambergris 74 j, tomato-leaf 78 j, pineapple 82 j
fig: iris 87 g, almond 82 g, cedar 88 g, tobacco 80 g, leather 78 g, vetiver 85 g, saffron 78 g, coconut 87 g, cypress 82 g, suede 82 g, coffee 74 g, honey 80 j, black-pepper 78 j, cardamom 80 j, tonka 80 j, plum 70 j, bay-leaf 78 g, frankincense 78 j
pear: freesia 87 g, iris 82 g, vetiver 74 g, tuberose 78 j, almond 80 j, cardamom 82 j, rum 80 j, ginger 78 j, honey 76 j, cinnamon 78 j, patchouli 80 j, caramel 78 j, green-tea 78 j, vanilla-orchid 78 j
plum: osmanthus 82 j, leather 84 j, tobacco 84 j, cinnamon 85 j, clove 80 j, tuberose 80 j, violet 82 j, saffron 80 j, incense 80 j, rum 85 j, cedar 78 j, immortelle 76 j, labdanum 80 j
raspberry: dark-chocolate 88 g, leather 87 j, violet 87 j, iris 82 j, cedar 80 g, patchouli 84 j, saffron 84 j, pink-pepper 78 j, almond 78 j, suede 86 j, thyme 72 j, peony 82 j, sandalwood 80 g, frankincense 74 j
cherry: almond 91 g, plum 76 g, apricot 74 g, peach 72 g, vetiver 76 g, leather 87 g, dark-chocolate 87 g, praline 82 g, rum 86 g, tuberose 80 g, cacao 85 g, tonka 88 j, tobacco 85 j, heliotrope 82 j, cinnamon 82 j, amaretto 82 j, smoke 74 j, black-pepper 76 j
black-cherry: almond 88 j, dark-chocolate 87 j, tobacco 88 j, leather 86 j, rum 86 j, tonka 86 j, cinnamon 82 j, oud 82 j, cedar 78 j
peach: tuberose 87 j, osmanthus 85 j, cardamom 78 j, rose 84 j, rum 80 j, patchouli 80 j, vetiver 74 j, basil 76 j, cognac 82 j, freesia 82 j, sandalwood 80 j, white-musk 80 j, honey 78 j
apricot: osmanthus 84 j, suede 84 j, almond 86 j, jasmine 80 j, honey 82 j, black-tea 82 j, tuberose 80 j, saffron 78 j, rosemary 72 j
apple: cinnamon 91 j, cedar 80 j, rose 76 j, caramel 85 j, birch 80 j, pineapple 72 j, white-musk 78 j, freesia 78 j, vetiver 74 j, rum 82 j, clove 80 j, patchouli 76 j, tonka 78 j
green-apple: cedar 78 j, white-musk 80 j, mint 76 j, violet-leaf 78 j, freesia 80 j, cucumber 76 j, peony 80 j
strawberry: caramel 80 j, rose 82 j, basil 78 j, cream 86 j, black-pepper 72 j, champagne 80 j, jasmine 76 j, cotton-candy 72 j, rhubarb 85 j, violet 78 j
pineapple: coconut 90 g, mango 80 g, passion-fruit 82 g, birch 92 j, moss 84 j, rum 85 j, ambergris 80 j, cedar 76 j, blackcurrant 82 j, sage 78 j, vanilla 74 j, leather 78 j
mango: coconut 87 g, passion-fruit 78 j, blackcurrant 78 j, tuberose 76 j, cardamom 80 j, lime 82 j, rum 76 j, chili 74 j, ylang 78 j, sandalwood 78 j, frangipani 80 j, vetiver 72 j
coconut: tiare 91 g, frangipani 88 g, vetiver 76 g, tuberose 84 j, rum 86 j, sweet-orange 72 j, almond 78 j, gardenia 80 j, jasmine 78 j, rice 82 j, cardamom 78 j, cacao 80 j, massoia 58 j
passion-fruit: sea-salt 74 j, vetiver 76 j, rum 80 j, frangipani 80 j, grapefruit 76 j, vanilla 76 j, jasmine 78 j
lychee: peony 88 g, raspberry 80 g, rose 91 g, oud 80 j, vanilla 74 j, incense 76 j, jasmine 80 j, freesia 82 j, bergamot 78 j, vetiver 74 j, champagne 76 j
rhubarb: rose 87 j, vetiver 82 j, ginger 80 j, vanilla 78 j, custard 82 j, blackcurrant 80 j, cedar 74 j, pink-pepper 82 j, white-musk 80 j, incense 72 j
pomegranate: rose 82 j, frankincense 82 j, patchouli 82 j, pink-pepper 80 j, oud 80 j, guaiac 78 j, opoponax 78 j, saffron 80 j
quince: honey 82 j, rose 80 j, cinnamon 82 j, cedar 76 j, moss 78 j, saffron 76 j
orange-blossom: honey 86 j, almond 82 j, tuberose 84 j, ambergris 80 j, cumin 60 j, white-musk 85 j, amber 82 j, petitgrain 80 j, benzoin 82 j, frankincense 76 j, cardamom 78 j, marshmallow 80 j, tonka 80 j, sandalwood 82 j, beeswax 80 j
tuberose: gardenia 80 g, tiare 82 g, coconut 84 j, ylang 80 j, leather 78 j, cinnamon 70 j, honey 76 j, incense 74 j, pink-pepper 78 j, amber 80 j, camphor 62 j
gardenia: tiare 76 j, musk 80 g, peach 80 j, pear 76 j, mushroom 54 j, freesia 76 j
iris: leather 90 j, suede 90 j, violet 82 j, vetiver 86 j, cedar 85 j, carrot-seed 78 j, frankincense 84 j, saffron 80 j, tonka 84 j, amber 86 j, black-pepper 80 j, cacao 84 j, tobacco 80 j, heliotrope 82 g, lipstick 76 j, benzoin 80 j, cardamom 80 j, powder 68 j, whisky 76 j, rice-powder 74 j, almond 80 j, praline 82 j
violet: suede 86 j, cedar 84 s, heliotrope 84 g, leather 85 j, vetiver 78 j, almond 80 j, lipstick 82 j, licorice 80 j, cucumber 74 j, powder 80 j, tonka 80 j, bergamot 78 j
peony: raspberry 82 j, pink-pepper 87 j, cedar 78 j, violet-leaf 78 j, freesia 76 j, mandarin 82 j, green-tea 80 j, vetiver 74 j
osmanthus: leather 90 j, suede 90 j, oolong-tea 90 j, apricot 82 j, iris 80 j, cedar 78 j, patchouli 78 j, sandalwood 82 j, saffron 80 j, bergamot 82 j, honey 80 j
heliotrope: tonka 86 g, almond 84 j, benzoin 80 j, white-musk 82 j, licorice 76 j, cassie 78 j, orange-blossom 80 j, milk 80 j
mimosa: violet 80 j, iris 82 j, honey 82 j, almond 80 j, sandalwood 80 j, green-tea 78 j, cassie 66 j, violet-leaf 80 j, heliotrope 78 j, white-musk 78 j, marine 72 j
magnolia: lemon 82 j, white-musk 82 j, peach 78 j, bergamot 80 j, green-tea 80 j, sandalwood 78 j, pear 80 j, grapefruit 78 j, bamboo 78 j, vetiver 74 j
carnation: clove 80 j, rose 85 j, black-pepper 80 j, sandalwood 80 j, vanilla 78 j, iris 80 j, incense 76 j, ylang 80 j, leather 78 j
frangipani: tiare 74 j, sandalwood 82 j, peach 80 j, vanilla 84 j, jasmine 78 j, sea-salt 78 j, ylang 74 j
hyacinth: narcissus 74 j, violet-leaf 78 j, lilac 74 j, incense 76 j, white-musk 76 j, wet-stone 78 j
lilac: white-musk 80 j, almond 78 j, violet 78 j, heliotrope 80 j, honey 74 j, cucumber 72 j, dew 78 j
narcissus: hay 85 j, tobacco 84 j, leather 82 j, iris 80 j, moss 82 j, honey 80 j
linden-blossom: honey 84 j, hay 80 j, lemon 78 j, green-tea 78 j, beeswax 80 j, white-musk 78 j
chamomile: honey 84 j, apple 80 j, hay 80 j, bergamot 76 j, neroli 78 j, clary-sage 74 j, tobacco 74 j
immortelle: rum 85 j, tobacco 85 j, leather 80 j, coffee 80 j, maple-syrup 72 j, vetiver 80 j, sandalwood 78 j, honey 78 j, cistus 80 j, vanilla 80 j
black-pepper: vetiver 88 j, cedar 86 j, leather 84 j, frankincense 85 j, tobacco 80 j, nutmeg 74 j, cardamom 78 j, ginger 78 j, grapefruit 84 j, incense 84 j, amber 80 j, elemi 80 j
pink-pepper: cedar 82 j, frankincense 85 j, vetiver 82 j, iris 82 j, patchouli 82 j, amber 80 j, leather 78 j, blackcurrant 80 j, pear 80 j, jasmine 80 j, incense 84 j, white-musk 78 j, saffron 74 j
cardamom: cedar 88 g, pink-pepper 80 j, saffron 82 j, nutmeg 76 j, black-cardamom 48 j, clove 74 g, ginger 82 g, coffee 90 j, vetiver 84 j, leather 80 j, violet 78 j, iris 80 j, lavender 82 j, tobacco 80 j, tonka 82 j, cinnamon 76 j, milk 86 j, frankincense 80 j, guaiac 80 j, juniper 82 j
saffron: leather 91 j, suede 90 j, honey 80 j, tobacco 82 j, incense 82 j, cedar 82 j, ambergris 80 j, date 82 j, praline 80 j, jasmine 80 j, tonka 78 j, milk 78 j, labdanum 82 j
cinnamon: clove 74 j, tobacco 86 j, tonka 84 j, honey 82 j, benzoin 84 j, cacao 84 j, leather 76 j, rum 86 j, coffee 82 j, frankincense 78 j, caramel 80 j, cedar 78 j, cola 80 j, ginger 80 j, carnation 72 j, praline 84 j
clove: tobacco 80 j, ylang 74 j, nutmeg 72 j, vanilla 78 j, sandalwood 74 j, incense 78 j, gingerbread 78 j, ginger 76 j, leather 72 j, red-wine 82 j
nutmeg: vetiver 80 j, cedar 80 j, lavender 76 j, coffee 80 j, vanilla 80 j, amber 78 j, leather 78 j, black-tea 74 j, tobacco 78 j, pumpkin 84 j, milk 80 j, sandalwood 78 j
star-anise: licorice 66 j, vanilla 80 j, lavender 80 j, almond 78 j, black-tea 78 j, coffee 80 j, violet 78 j, tonka 78 j, patchouli 74 j, pear 80 j
ginger: vetiver 82 j, cedar 80 j, neroli 80 j, black-tea 82 j, honey 82 j, lemongrass 80 j, white-musk 76 j, sandalwood 80 j, amber 76 j, rum 78 j, frankincense 76 j, tonka 76 j, cola 78 j
tonka: tobacco 92 g, almond 86 j, coffee 86 j, cedar 84 j, leather 82 j, vetiver 84 j, rum 86 g, benzoin 80 j, honey 82 j, hay 78 j, cacao 85 j, hazelnut 82 g, labdanum 82 j, caramel 78 j, pistachio 82 j, sage 78 j, frankincense 78 j
cacao: vetiver 82 j, coffee 86 g, hazelnut 90 g, leather 80 j, rum 84 j, almond 80 j, tobacco 85 j, frankincense 72 j, chili 78 j, caramel 78 j, amber 80 j, orange-peel 85 j, cognac 82 j
dark-chocolate: coffee 85 j, hazelnut 88 j, chili 82 j, orange-peel 87 j, praline 78 g, rum 85 j, whisky 80 j, sea-salt 84 j, vetiver 80 j, tobacco 82 j, iris 78 j
coffee: hazelnut 88 g, vetiver 82 j, leather 82 j, tobacco 84 j, caramel 86 g, whipped-cream 82 g, praline 82 g, amaretto 85 g, brown-sugar 82 g, cedar 80 j, rum 85 j, guaiac 80 j, orange-blossom 80 j, lavender 76 j, milk 86 j, oud 80 j, frankincense 76 j, benzoin 78 j, bourbon 84 j
honey: tobacco 90 j, beeswax 68 j, hay 82 j, leather 80 j, ginger 80 j, benzoin 74 j, almond 80 j, labdanum 78 j, thyme 80 j, whisky 82 j, propolis 60 j, frankincense 78 j, immortelle 78 j, milk 82 j, sandalwood 80 j
almond: heliotrope 84 j, pistachio 80 j, milk 82 j, sandalwood 82 j, tobacco 78 j, leather 78 j, rum 78 j, coffee 78 j, caramel 74 j
caramel: praline 74 g, whipped-cream 78 g, banana 80 j, vetiver 76 j, tobacco 80 j, lavender 76 j, whisky 82 j, popcorn 80 j, milk 80 j, frankincense 70 j, hazelnut 82 j
praline: cognac 84 g, cinnamon 82 g, tonka 82 g, vanilla 82 g, iris 82 j, rum 80 j, sea-salt 80 j, sandalwood 80 j, pear 82 j, orange-blossom 80 j, vetiver 76 j
pistachio: cardamom 86 j, rose 80 j, saffron 82 j, orange-blossom 80 j, sandalwood 82 j, cream 82 j, cherry 80 j, milk 80 j, caramel 78 j, honey 80 j, white-musk 78 j
hazelnut: vetiver 80 g, iris 78 g, cedar 80 g, praline 76 j, tobacco 78 j, milk 80 j
milk: fig 84 j, rice 84 j, banana 80 j, matcha 82 j, white-musk 80 j, cinnamon 80 j, rose 74 j, oolong-tea 82 j
matcha: white-chocolate 82 j, rice 82 j, yuzu 82 j, bamboo 80 j, jasmine 78 j, vetiver 76 j, sandalwood 78 j, moss 74 j
rum: tobacco 90 g, benzoin 84 g, labdanum 82 g, leather 82 j, raisin 86 j, oak 85 j, brown-sugar 80 j, amber 84 j, cedar 78 j, guaiac 78 j, davana 78 j, patchouli 80 j
whisky: oak 88 j, tobacco 88 j, leather 85 j, smoke 85 j, birch 80 j, vetiver 82 j, amber 82 j, moss 76 j, cedar 82 j, maple-syrup 80 j
cognac: oak 87 j, tobacco 87 j, cinnamon 84 j, leather 82 j, vanilla 84 j, amber 82 j, rose 76 j, date 80 j
gin: cucumber 86 j, vetiver 80 j, cardamom 80 j, lemon 82 j, cedar 78 j, angelica 80 j, orris-root 78 j, rose 74 j
champagne: raspberry 82 j, rose 80 j, white-musk 76 j, bergamot 80 j, brioche 78 j, ambergris 74 j, ginger 76 j
frankincense: myrrh 86 g, fir-balsam 84 g, cedar 86 j, vetiver 82 j, labdanum 85 j, benzoin 82 j, leather 82 j, elemi 76 j, orris-root 84 j, tobacco 78 j, cypress 82 j, pine 80 j, smoke 78 j, birch 76 j, white-musk 74 j, lavender 76 j
myrrh: labdanum 82 j, rose 82 j, sandalwood 82 j, opoponax 68 j, cinnamon 80 j, patchouli 80 j, licorice 80 j, tonka 80 j, vanilla 82 j, saffron 80 j, honey 80 j, oud 82 j, iris 76 j, leather 80 j
benzoin: labdanum 84 g, sandalwood 82 j, tobacco 82 j, leather 78 j, opoponax 78 j, coffee 78 j, incense 82 j, cardamom 78 j, bergamot 78 j, patchouli 82 j
labdanum: leather 87 j, tobacco 82 j, vetiver 78 j, cedar 78 j, sandalwood 80 j, incense 84 j, tonka 82 j, plum 80 j, orange-blossom 78 j, castoreum 76 j
cedar: vetiver 85 j, leather 86 j, tobacco 84 j, cypress 70 j, iris 85 j, black-pepper 86 j, incense 84 j, ambergris 82 j, sandalwood 70 g, suede 80 j, white-musk 80 j
vetiver: leather 86 j, tobacco 85 j, sandalwood 80 g, cypress 80 j, incense 82 j, smoke 82 j, ambergris 82 j, hay 78 j, licorice 78 j, guaiac 78 j, cola 72 j
guaiac: smoke 78 j, incense 82 j, tobacco 84 j, leather 84 j, rose 82 j, vanilla 82 j, birch 72 j, amber 80 j, frankincense 82 j
birch: leather 88 j, tobacco 82 j, moss 80 j, vanilla 78 j, labdanum 80 j, styrax 80 j, rose 78 j, ambergris 76 j, bergamot 80 j, castoreum 76 j
ambergris: seaweed 78 j, sandalwood 80 j, leather 78 j, tobacco 78 j, lavender 76 j, iris 78 j, incense 78 j, driftwood 82 j
suede: tobacco 82 j, amber 80 j, apricot 84 j, sandalwood 80 j, white-musk 78 j, peach 82 j, rose 82 j, patchouli 76 j, black-tea 76 j
leather: tobacco 91 g, sandalwood 80 j, incense 80 j, amber 84 j, smoke 82 j, styrax 85 j, whisky 85 j, castoreum 80 j, honey 80 j, tonka 82 j, thyme 80 j
tobacco: hay 85 j, immortelle 85 j, amber 86 j, incense 78 j, date 85 j, raisin 84 j, sandalwood 82 j, guaiac 84 j, honey 90 j, mahogany 78 j
fir-balsam: smoke 80 j, vanilla 78 j, raspberry 74 j, cedar 78 j, sweet-orange 80 g, vetiver 78 j, amber 82 j, snow 82 j, incense 84 j, clove 78 j
pine: incense 80 j, smoke 80 j, vetiver 78 j, snow 80 j, amber 76 j, leather 78 j, bergamot 76 j, eucalyptus 74 j
hinoki: incense 86 j, green-tea 80 j, vetiver 80 j, moss 80 j, lemon 80 j, cypress 64 j, thyme 72 j, iris 78 j, rice 78 j
palo-santo: frankincense 82 j, coconut 80 j, vanilla 80 j, sage 82 j, grapefruit 80 j, cardamom 80 j, vetiver 80 j, sandalwood 76 j, rose 76 j, mint 74 j
driftwood: sage 82 j, vetiver 80 j, seaweed 84 j, incense 76 j, juniper 78 j, white-musk 76 j
cucumber: water-lily 82 j, green-tea 80 j, basil 78 j, lotus 78 j, dill 74 j, rose 72 j, white-musk 78 j
basil: tomato-leaf 86 j, fig 80 j, vetiver 80 j, black-pepper 78 j, cedar 76 j, neroli 78 j
tomato-leaf: blackcurrant-bud 78 j, vetiver 78 j, rose 74 j, mint 74 j, moss 78 j, geranium 78 j, lemon 78 j
lotus: water-lily 66 j, white-musk 80 j, sandalwood 78 j, bamboo 80 j, rice 78 j, incense 78 j, peony 78 j
bamboo: cedar 74 j, white-musk 78 j, water-lily 78 j, vetiver 76 j, lemon 78 j
cola: vanilla 80 j, cedar 74 j, leather 74 j, cherry 85 j, nutmeg 78 j
smoke: vanilla 80 j, marshmallow 84 j, rose 76 j, sea-salt 78 j, birch 70 j, honey 78 j
incense: sandalwood 86 j, amber 86 j, jasmine 78 j, cypress 82 j, white-musk 74 j`.split(`
`)){let[t,n]=e.split(`: `);for(let e of n.split(`, `)){let[n,r,i]=e.split(` `);if(!s(t)||!s(n))continue;let a=c.get(o(t,n));(!a||l[i]>l[a.basis])&&c.set(o(t,n),{score:Number(r),basis:i})}}var u=new Map;for(let e of`mandarin: sweet-orange blood-orange clementine tangerine satsuma kumquat orange-peel
lemon: lime makrut-lime finger-lime calamansi sudachi citron buddhas-hand lemon-peel lemon-verbena lemongrass citronella lemon-balm
grapefruit: pomelo
neroli: petitgrain
marine: ozone fresh-water seaweed mountain-air
sea-salt: seashell sand
rain: wet-stone flint clay damp-earth mist dew
white-musk: clean-cotton linen soap musk skin-musk crystal-musk cashmere silk powder talc rice-powder black-musk
black-tea: oolong-tea earl-grey-tea rooibos mate chai
green-tea: matcha white-tea
mint: spearmint peppermint eucalyptus tea-tree camphor
rosemary: thyme oregano marjoram sage bay-leaf hyssop myrtle sagebrush
lavender: lavandin
clary-sage: mugwort wormwood
star-anise: aniseed fennel fennel-seed tarragon licorice absinthe licorice-candy
juniper: gin cypress
moss: tree-moss lichen fern
violet-leaf: ivy nettle cucumber
cut-grass: clover reed
fig-leaf: fig-tree
peach: nectarine apricot mirabelle peach-blossom
plum: prune raisin date
raspberry: strawberry wild-strawberry blackberry boysenberry mulberry
blackcurrant: blackcurrant-bud redcurrant cranberry blueberry elderberry gooseberry
cherry: black-cherry
apple: green-apple quince
mango: papaya guava passion-fruit jackfruit
rose: damask-rose may-rose tea-rose white-rose geranium rose-hip
jasmine: sambac-jasmine honeysuckle karo-karounde
orange-blossom: neroli
tuberose: gardenia tiare frangipani
lily-of-the-valley: lilac hyacinth freesia lily magnolia
violet: violet-blossom pansy heliotrope
iris: orris-root
peony: ranunculus camellia cherry-blossom apple-blossom plum-blossom
ylang: champaca frangipani
mimosa: cassie acacia-blossom linden-blossom broom
orchid: vanilla-orchid black-orchid
carnation: stock wallflower
black-pepper: white-pepper long-pepper grains-of-paradise
pink-pepper: sichuan-pepper timur-pepper
cardamom: black-cardamom coriander-seed
cinnamon: cassia
nutmeg: mace allspice
cacao: dark-chocolate milk-chocolate white-chocolate hot-chocolate
caramel: salted-caramel toffee butterscotch burnt-sugar brown-sugar maple-syrup
almond: marzipan amaretto almond-blossom
hazelnut: praline walnut pecan macadamia chestnut
coffee: espresso cappuccino tiramisu
milk: cream condensed-milk whipped-cream yogurt butter
vanilla: custard creme-brulee ice-cream vanilla-orchid
rum: whisky bourbon cognac molasses
honey: beeswax propolis
amber: white-amber black-amber
frankincense: incense elemi copal mastic
myrrh: opoponax
benzoin: tolu-balsam peru-balsam styrax
labdanum: cistus
cedar: virginia-cedar atlas-cedar redwood oak teak sawdust
pine: fir spruce larch pine-cone thuja fir-balsam pine-resin
sandalwood: amyris cashmere-wood massoia
vetiver: nagarmotha papyrus
birch: smoke bonfire charcoal ash
guaiac: palo-santo
leather: black-leather russian-leather castoreum
suede: white-leather
tobacco: pipe-tobacco blond-tobacco cigar`.split(`
`)){let[t,n]=e.split(`: `);for(let e of n.split(` `))s(e)&&!u.has(e)&&u.set(e,t)}var d={s:`study`,g:`guide`,j:`judgement`},f=(e,t,n)=>Math.max(t,Math.min(n,e)),p=new Map;function m(e,t){let n=s(e.id)&&s(t.id),l=o(e.id,t.id),m=n&&p.get(l);if(m)return m;let g=function(e,t,n){if(e.id===t.id)return{score:40,evidence:`estimate`};let s=c.get(n);if(s)return{score:s.score,evidence:d[s.basis]};let l=function(e,t){let n=e.character,r=t.character,o=a[i.indexOf(e.family)][i.indexOf(t.family)];return e.category===t.category?o-=6:e.family===t.family&&(o+=8),e.section!==t.section&&(o+=4),o-=2.5*Math.max(0,n.intensity+r.intensity-14),o-=3*Math.max(0,n.sweetness+r.sweetness-16),Math.min(n.freshness,r.freshness)<2&&Math.max(n.freshness,r.freshness)>8&&Math.max(n.darkness,r.darkness)>7&&(o-=6),Math.max(n.sweetness,r.sweetness)>7&&Math.max(n.darkness,r.darkness)>6&&n.sweetness!==r.sweetness&&(o+=3),f(60+(o-60)*.7,25,76)}(e,t),p=u.get(e.id),m=u.get(t.id),g;if(h(e.id,t.id))return{score:Math.round(Math.min(l,50)),evidence:`estimate`};for(let[n,i,a]of[[p,t.id,p],[e.id,m,m],[p,m,p]]){let e=n&&i&&c.get(o(n,i));e&&(!g||e.score>g.score)&&(g={score:e.score,via:r.get(a).name})}return g?{score:Math.round(.6*g.score+.4*l),evidence:`relative`,via:g.via}:{score:Math.round(l),evidence:`estimate`}}(e,t,l);return n&&p.set(l,g),g}var h=(e,t)=>{let n=u.get(e),r=u.get(t);return e===t||n===t||r===e||!!n&&n===r};function g(e){let t=new Map,n=(e,n)=>{let r=t.get(e.id);r?r.weight+=n:t.set(e.id,{scent:e,weight:n})};for(let t of Object.values(e.cards)){let e=(t.notes??[]).flatMap(e=>r.get(e)??[]);if(e.length)for(let r of e)n(r,t.presence/e.length);else n(_(t),t.presence)}return[...t.values()]}function _(e){return r.get(t[e.itemId]??e.itemId)??{...e,id:e.itemId,section:`heart`}}var v=n.filter(e=>e.kind===`note`),y=new Map(v.map((e,t)=>[e.id,t])),b=new Uint8Array(v.length**2);function x(t,n={}){let r=g(t),i=r.reduce((e,t)=>e+t.weight,0);if(!i)return[];let a=new Set(r.map(e=>e.scent.id)),o=Object.keys(t.cards).length,s=new Set(e.filter(e=>!t.order[e].length)),c=r.map(({scent:e,weight:t})=>({scent:e,weight:t,at:y.get(e.id)})),l=v.filter(e=>!a.has(e.id)&&(!n.section||e.section===n.section)).map(e=>{let t=0,n=1/0,r=y.get(e.id)*v.length;for(let{scent:i,weight:a,at:o}of c){let s=o===void 0?m(e,i).score:b[r+o]||(b[r+o]=m(e,i).score);t+=s*a,s<n&&(n=s)}let a=t/i,l=o>1&&s.has(e.section),u=.75*a+.25*n;return{item:e,fit:u,fills:l,raw:u+(l?5:0)}}).sort((e,t)=>t.raw-e.raw||e.item.name.localeCompare(t.item.name)),u=n.limit??6,d=[],f=[...l];for(;d.length<u&&f.length;){let e=d.slice(Math.floor(d.length/6)*6),t=f.findIndex(t=>e.filter(e=>e.item.family===t.item.family).length<2&&!d.some(e=>h(e.item.id,t.item.id)));if(t<0)break;d.push(...f.splice(t,1))}return d.map(({item:e,fit:t,fills:n})=>({item:e,score:Math.round(t),...n?{fills:e.section}:{},matches:r.map(({scent:t})=>({name:t.name,...m(e,t)})).sort((e,t)=>t.score-e.score)}))}function S(e,t,n=6){let r=_(e);return v.filter(e=>e.id!==r.id&&!t.has(e.id)).map(e=>{let t=m(e,r);return{item:e,score:t.score,matches:[{name:r.name,...t}]}}).sort((e,t)=>t.score-e.score||e.item.name.localeCompare(t.item.name)).slice(0,n)}function C(e){let t=g(e),n=[];for(let e=0;e<t.length;e++)for(let r=e+1;r<t.length;r++)n.push({a:t[e].scent.name,b:t[r].scent.name,w:t[e].weight*t[r].weight,...m(t[e].scent,t[r].scent)});if(!n.length)return;let r=[...n].sort((e,t)=>t.score-e.score);return{score:Math.round(n.reduce((e,t)=>e+t.score*t.w,0)/n.reduce((e,t)=>e+t.w,0)),best:r[0],worst:r.at(-1)}}export{g as a,x as i,C as n,S as r,m as t};