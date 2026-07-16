const dishes = [
  { id:'raya', number:'01', name:'Tortilla de Raya', category:'Mar y tradición', image:'assets/tortilla-de-raya.jpg', lede:'Raya seca, huevo y ají se unen en una tortilla dorada que nace frente a las caletas de Lambayeque.', origin:'En las caletas de San José y Santa Rosa, la raya se sala y seca como se hacía desde tiempos prehispánicos. Esa técnica conserva el pescado y le da a la tortilla su sabor profundo.', place:'Caletas de San José y Santa Rosa', ingredients:[['Raya seca','Protagonista marino: se remoja, cocina y deshilacha.'],['Huevos','Dan cuerpo y ligan la mezcla.'],['Ají amarillo','Aporta color y un picor amable.'],['Cebolla china','Aroma fresco para el relleno.'],['Cochayuyo','Alga opcional de textura tradicional.']], steps:[['Remojar','Deja la raya seca en agua desde la noche anterior.'],['Cocinar y deshilachar','Hierve entre 15 y 20 minutos; enfría, retira piel y espinas.'],['Mezclar','Integra huevo batido, cebollas, ajo, harina y ají.'],['Dorar','Fríe lentamente por ambos lados y sirve con yuca, camote y zarza.']], nutrition:[['Proteínas',88,'alto'],['Omega-3',58,'medio'],['Vitaminas B',73,'alto'],['Grasas',28,'bajo']], curiosity:'En 2023, un ranking internacional la puso en debate. En Lambayeque, sin embargo, sigue siendo una delicia local, nutritiva y profundamente identitaria.' },
  { id:'pato', number:'02', name:'Arroz con Pato', category:'El verde del norte', image:'assets/arroz-con-pato.jpg', lede:'Una presa tierna sobre arroz verde de culantro: el plato que reúne la herencia nativa y la cocina mestiza.', origin:'El gusto por los patos nativos se encontró con el arroz, las cebollas y el culantro llegados durante la colonia. El resultado se volvió uno de los emblemas de la costa norte.', place:'Chiclayo y el norte peruano', ingredients:[['Pato','La presa se marina y cocina hasta quedar tierna.'],['Culantro','Da el color verde y el aroma principal.'],['Cerveza','Acompaña la cocción del pato y el arroz.'],['Ají mirasol','Aporta sabor y calidez al aderezo.'],['Arroz','Absorbe el caldo verde y sabroso.']], steps:[['Macerar','Refrigera el pato con cerveza durante al menos ocho horas.'],['Sellar','Dora el pato y prepara el aderezo con cebolla, ajo y ají.'],['Cocinar lento','Añade culantro, espinaca, caldo y cerveza; cocina hasta ablandar.'],['Hacer el arroz','Usa el caldo verde con arroz, pimiento y arvejas.']], nutrition:[['Proteínas',85,'alto'],['Hierro',69,'alto'],['Energía',78,'alto'],['Fibra',38,'medio']], curiosity:'Es un símbolo del mestizaje culinario: combina ingredientes introducidos con ají, culantro y loche, sabores arraigados al norte peruano.' },
  { id:'chinguirito', number:'03', name:'Chinguirito', category:'Cebiche de la memoria', image:'assets/chinguirito.jpg', lede:'Fresco, ácido y picante: el pez guitarra seco se transforma en uno de los cebiches más singulares del Perú.', origin:'El pez guitarra se deshidrata, sala y deshilacha en las caletas de Pimentel, Santa Rosa y San José. Es una solución ingeniosa de los pescadores para conservar y disfrutar el mar.', place:'Pimentel, Santa Rosa y San José', ingredients:[['Pez guitarra','Se remoja, golpea y deshilacha finamente.'],['Limón norteño','Equilibra la salazón con su acidez.'],['Cebolla roja','Frescura y textura crocante.'],['Ají limo','Picor y aroma del cebiche norteño.'],['Culantro','Toque herbal y final refrescante.']], steps:[['Remojar','Suaviza el pescado entre 30 y 45 minutos en agua fría.'],['Ablandar','Escurre y golpea suavemente para abrir las fibras.'],['Sazonar','Mezcla las hilachas con ají, culantro y pimienta.'],['Terminar','Añade limón y cebolla; sirve de inmediato con yuca y camote.']], nutrition:[['Proteínas',92,'alto'],['Fósforo',82,'alto'],['Calcio',70,'alto'],['Omega-3',42,'moderado']], curiosity:'Su nombre alude al estado deshilachado del pez guitarra. Es un cebiche que nació de la creatividad de los pescadores, no de pescado fresco.' },
  { id:'espesado', number:'04', name:'Espesado Chiclayano', category:'El lunes se celebra', image:'assets/espesado-chiclayano.jpg', lede:'Un potaje espeso de choclo, loche y culantro que en Lambayeque tiene un día reservado: el lunes.', origin:'Se relaciona con el Yemeque, una preparación de maíz de la cultura Mochica. Con ingredientes incorporados en época colonial, se convirtió en el espesado que une las mesas lambayecanas.', place:'Monsefú y Lambayeque', ingredients:[['Choclo molido','Construye la textura cremosa y espesa.'],['Zapallo loche','Aroma local, dulzor y color.'],['Carne de pecho','Aporta un caldo de fondo sabroso.'],['Zarandaja','Legumbre tradicional de la región.'],['Culantro','Perfuma el aderezo y el potaje.']], steps:[['Hacer el caldo','Cocina la carne para formar una base intensa.'],['Preparar aderezo','Sofríe cebolla, ajo, ajíes y culantro.'],['Espesar','Incorpora choclo molido y loche sin dejar de mover.'],['Servir','Añade carne y zarandaja; acompaña con yuca y arroz.']], nutrition:[['Energía',76,'alto'],['Fibra',66,'alto'],['Proteínas',64,'alto'],['Vitamina A',72,'alto']], curiosity:'Antes se le conocía como Yemeque, palabra de origen Muchik. Prepararlo cada lunes es una costumbre viva en Lambayeque.' },
  { id:'cabrito', number:'05', name:'Seco de Cabrito', category:'Sabor de celebración', image:'assets/seco-de-cabrito.jpg', lede:'Cabrito tierno, chicha de jora, culantro y loche: un guiso de paciencia que perfuma las celebraciones norteñas.', origin:'El ganado caprino llegó durante la colonia y encontró un territorio ideal en el norte. La receta se volvió local al reemplazar el vino por chicha de jora y sumar ajíes, culantro y loche.', place:'Bosques secos del norte', ingredients:[['Cabrito de leche','Carne delicada que se cocina lentamente.'],['Chicha de jora','Maceración de maíz que enternece la carne.'],['Zapallo loche','Clave del perfil lambayecano.'],['Ají amarillo','Sabor y color para el aderezo.'],['Culantro','El verde aromático que define el seco.']], steps:[['Macerar','Baña el cabrito en chicha de jora, sal, pimienta y comino.'],['Hacer el aderezo','Cocina lentamente cebolla, ajo, ají amarillo y ají panca.'],['Sellar y perfumar','Sella la carne e incorpora culantro y loche rallado.'],['Reducir','Añade el líquido de maceración y cocina entre 45 y 60 minutos.']], nutrition:[['Proteínas',84,'alto'],['Hierro',76,'alto'],['Grasas saturadas',22,'bajo'],['Energía',62,'medio']], curiosity:'El “seco” no es seco: su nombre probablemente viene de reducir el guiso hasta lograr una salsa espesa. El loche lambayecano es irreemplazable en su versión más tradicional.' }
];

Object.assign(dishes[0], { history:[
  ['El oficio del mar','La tortilla de raya nace en las caletas de San José y Santa Rosa, donde el vínculo entre pesca y cocina se mantiene vivo. La raya gigante llega desde largas faenas, algunas realizadas cerca de las islas Lobos de Tierra y Lobos de Afuera.'],
  ['Una técnica antigua','Antes de entrar a la sartén, la raya se sala y se seca. Esta forma de conservación conecta el plato con el conocimiento que las culturas Mochica, Chimú y Sicán desarrollaron para aprovechar los recursos del litoral.'],
  ['Una mesa de Lambayeque','La receta pasa de generación en generación entre familias pescadoras. También aparece en ferias y celebraciones como FEXTICUM de Monsefú, junto al arroz con pato, la causa ferreñafana y el chinguirito.']
], facts:[
  ['Origen','Caletas del litoral','San José y Santa Rosa son parte esencial de su historia.'],['Técnica','Salado y secado','Conserva el sabor del mar y concentra su identidad.'],['Acompañamiento','Yuca y camote','El dulzor del camote equilibra el perfil salino.'],['Aporte','Omega-3 y B12','Proteína de buena calidad, fósforo y calcio.']
] });
Object.assign(dishes[1], { history:[
  ['Una fusión norteña','La afición prehispánica por los patos nativos se encontró con el arroz, la cebolla y el culantro introducidos durante la colonia. De ese encuentro nació un plato verde, aromático e inconfundible.'],
  ['El color de la fiesta','El culantro y la espinaca dan al arroz su tono característico, mientras el pato se cocina lentamente en un caldo sabroso. Es una receta que exige tiempo y se sirve con orgullo.'],
  ['Emblema de celebración','En Chiclayo y el norte, el arroz con pato acompaña visitas, fechas especiales y almuerzos familiares. Es también uno de los platos más buscados por quienes recorren restaurantes y picanterías de la región.']
], facts:[
  ['Identidad','Cocina mestiza','Une productos originarios y aportes de la colonia.'],['Color','Verde de culantro','El licuado de culantro y espinaca define el arroz.'],['Tiempo','8 h de maceración','El pato se marina antes de iniciar la cocción.'],['Servicio','Presa y zarza','Se presenta con arroz verde, salsa criolla y lechuga.']
] });
Object.assign(dishes[2], { history:[
  ['Nacido en la caleta','El chinguirito está ligado a Pimentel, Santa Rosa y San José, puertos donde el pez guitarra ha sido un recurso tradicional para las familias pescadoras del norte.'],
  ['De pescado seco a cebiche','El pez guitarra se deshidrata y se sala al sol; recién entonces recibe el nombre de chinguirito. Al remojarlo, deshilacharlo y sazonarlo con limón, se convierte en un cebiche fresco y potente.'],
  ['Sabor que se hereda','Su preparación se transmite entre generaciones y ocupa un lugar importante en ferias gastronómicas lambayecanas. Su perfil intenso lo distingue de un cebiche elaborado con pescado fresco.']
], facts:[
  ['Protagonista','Pez guitarra','Se utiliza seco, salado y finamente deshilachado.'],['Técnica','Remojo de 30-45 min','Reduce el exceso de sal y suaviza las fibras.'],['Picor','Ají limo o arnaucho','Aporta el aroma característico del norte.'],['Maridaje','Chicha de jora','Se sirve con yuca, camote, choclo y cancha.']
] });
Object.assign(dishes[3], { history:[
  ['Memoria mochica','El espesado se relaciona con el Yemeque, un potaje de maíz preparado en época Mochica. Es una de las recetas más antiguas y representativas de Lambayeque.'],
  ['Mestizaje en la olla','Con el tiempo se sumaron carne, cebolla y culantro a la base prehispánica de choclo. El zapallo loche, los ajíes y la zarandaja dieron forma al potaje espeso que conocemos hoy.'],
  ['Los lunes son su día','En Lambayeque existe la tradición de comer espesado los lunes. En Monsefú y otros distritos se ofrece en picanterías y festividades como una costumbre que todavía reúne familias.']
], facts:[
  ['Nombre antiguo','Yemeque','Palabra de origen Muchik asociada al potaje de maíz.'],['Día tradicional','Lunes','Una costumbre vigente en las mesas lambayecanas.'],['Textura','Choclo molido','Se remueve para lograr su consistencia cremosa.'],['Sabor local','Zapallo loche','Aporta aroma, color y dulzor norteño.']
] });
Object.assign(dishes[4], { history:[
  ['Un paisaje para el cabrito','El ganado caprino llegó durante la colonia y encontró en el clima seco y los bosques de algarrobo del norte un territorio ideal para su crianza.'],
  ['Una receta adaptada','Cocineros locales transformaron el estofado español: cambiaron el vino por chicha de jora e incorporaron ají amarillo, culantro y zapallo loche. Así se consolidó el perfil lambayecano del seco.'],
  ['Hospitalidad en la mesa','El seco de cabrito es plato bandera de almuerzos dominicales, cumpleaños, bautizos y fiestas patronales. Prepararlo en grandes ollas comunica abundancia y bienvenida.']
], facts:[
  ['Maceración','Chicha de jora','Su acidez ayuda a enternecer la carne.'],['Cocción','45-60 minutos','El fuego lento deja el cabrito suave y jugoso.'],['Secreto local','Zapallo loche','Producto lambayecano que vuelve cremosa la salsa.'],['Acompañamiento','Frijoles y zarza','Arroz blanco y salsa criolla completan el plato.']
] });

const grid = document.getElementById('dishGrid');
const view = document.getElementById('dishView');
const heroImage = document.getElementById('heroImage');
let activeDish = dishes[0];
let activeTab = 'origin';

grid.innerHTML = dishes.map(d => `<button class="dish-card" data-dish="${d.id}" aria-label="Explorar ${d.name}"><span class="dish-card-image" style="background-image:url('${d.image}')"></span><span class="dish-card-content"><span class="dish-number">${d.number} / 05</span><span class="dish-name">${d.name}</span><span class="dish-read">Explorar <b>→</b></span></span></button>`).join('');

const content = document.getElementById('tabContent');
function renderTab() {
  const d = activeDish;
  if (activeTab === 'origin') content.innerHTML = `<h3>Un sabor que cuenta su lugar</h3><p class="history-intro">Explora los momentos que hicieron de esta receta un símbolo de la cocina chiclayana.</p><div class="history-list">${d.history.map((h,i)=>`<button class="history-item ${i===0?'active':''}" data-history><span class="history-number">0${i+1}</span><span><b>${h[0]}</b><em>${h[1]}</em></span><i>+</i></button>`).join('')}</div><span class="origin-place"><i></i> ${d.place}</span>`;
  if (activeTab === 'ingredients') content.innerHTML = `<h3>Ingredientes con identidad</h3><p class="interactive-hint">Selecciona un ingrediente para conocer su función en la receta.</p><div class="ingredients">${d.ingredients.map((i,n)=>`<button class="ingredient ${n===0?'active':''}" data-ingredient data-info="${i[1]}" aria-pressed="${n===0}">${i[0]}</button>`).join('')}</div><div class="ingredient-detail" data-active-ingredient><span>Ingrediente destacado</span><p>${d.ingredients[0][1]}</p></div>`;
  if (activeTab === 'steps') content.innerHTML = `<h3>Preparación paso a paso</h3><div class="timeline">${d.steps.map((s,i)=>`<button class="step ${i===0?'active':''}" data-step><b>0${i+1} · ${s[0]}</b><span>${s[1]}</span></button>`).join('')}</div>`;
  if (activeTab === 'facts') content.innerHTML = `<h3>Datos clave</h3><p class="interactive-hint">Toca una tarjeta para descubrir el detalle detrás de cada dato.</p><div class="fact-grid">${d.facts.map((f,i)=>`<button class="fact-card ${i===0?'active':''}" data-fact data-info="${f[2]}"><span>${f[0]}</span><strong>${f[1]}</strong><i>↗</i></button>`).join('')}</div><div class="fact-detail" data-active-fact><span>En contexto</span><p>${d.facts[0][2]}</p></div>`;
  if (activeTab === 'nutrition') content.innerHTML = `<h3>Un aporte para tu mesa</h3><div class="nutrition-list">${d.nutrition.map(n=>`<div class="nutrient"><span>${n[0]}</span><div class="bar"><b style="width:${n[1]}%"></b></div><em>${n[2]}</em></div>`).join('')}</div>`;
  if (activeTab === 'curiosity') content.innerHTML = `<h3>¿Sabías que...?</h3><div class="curiosity"><p>${d.curiosity}</p></div>`;
}
function openDish(id) {
  activeDish = dishes.find(d=>d.id===id); activeTab = 'origin';
  document.getElementById('detailKicker').textContent = `${activeDish.number} — ${activeDish.category}`;
  document.getElementById('detailTitle').textContent = activeDish.name;
  document.getElementById('detailLede').textContent = activeDish.lede;
  document.getElementById('dishPhoto').style.backgroundImage = `url('${activeDish.image}')`;
  document.getElementById('photoLabel').textContent = `${activeDish.category} · Chiclayo`;
  document.querySelectorAll('.tab').forEach((t,i)=>{t.classList.toggle('active',i===0);t.setAttribute('aria-selected',i===0);});
  renderTab(); view.classList.add('open'); view.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
}
grid.addEventListener('click', e=>{const card=e.target.closest('.dish-card');if(card)openDish(card.dataset.dish)});
document.getElementById('backButton').addEventListener('click',()=>{view.classList.remove('open');view.setAttribute('aria-hidden','true');document.body.style.overflow='';});
document.querySelector('.tabs').addEventListener('click',e=>{const tab=e.target.closest('.tab');if(!tab)return; activeTab=tab.dataset.tab; document.querySelectorAll('.tab').forEach(t=>{const on=t===tab;t.classList.toggle('active',on);t.setAttribute('aria-selected',on)});renderTab();});
content.addEventListener('click',e=>{
  const step=e.target.closest('[data-step]');
  const history=e.target.closest('[data-history]');
  const ingredient=e.target.closest('[data-ingredient]');
  const fact=e.target.closest('[data-fact]');
  if(step) content.querySelectorAll('[data-step]').forEach(s=>s.classList.toggle('active',s===step));
  if(history) content.querySelectorAll('[data-history]').forEach(s=>s.classList.toggle('active',s===history));
  if(ingredient){ content.querySelectorAll('[data-ingredient]').forEach(s=>{const on=s===ingredient;s.classList.toggle('active',on);s.setAttribute('aria-pressed',on);}); content.querySelector('[data-active-ingredient] p').textContent=ingredient.dataset.info; }
  if(fact){ content.querySelectorAll('[data-fact]').forEach(s=>s.classList.toggle('active',s===fact)); content.querySelector('[data-active-fact] p').textContent=fact.dataset.info; }
});
document.getElementById('creditsButton').addEventListener('click',e=>{const panel=document.getElementById('creditsPanel');const open=panel.hasAttribute('hidden');panel.toggleAttribute('hidden',!open);e.currentTarget.setAttribute('aria-expanded',open);e.currentTarget.querySelector('span').textContent=open?'−':'+';});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view.classList.contains('open'))document.getElementById('backButton').click();});
const heroImages=['assets/tortilla-de-raya.jpg','assets/caballitos-de-totora.jpg','assets/arroz-con-pato.jpg'];
let heroIndex=0; setInterval(()=>{heroIndex=(heroIndex+1)%heroImages.length;heroImage.style.backgroundImage=`url('${heroImages[heroIndex]}')`;},5500);
