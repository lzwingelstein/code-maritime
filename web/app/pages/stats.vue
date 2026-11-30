<script setup lang="ts">
import { COURSES } from '~/courses'
import { PRACTICE_ID } from '~/courses/practice'
import { EXAM, EXAM_ID } from '~/courses/exam'
import { bestExam } from '~/engine/progress'
import { dayKey } from '~/engine/streak'
import { accuracy, activity, fragileUnits, mostMissed, totals } from '~/engine/stats'

const { progress, reset } = useProgress()
const confirming = ref(false)
function onReset() {
  if (confirming.value) {
    reset()
    confirming.value = false
  }
  else confirming.value = true
}
const now = Date.now()
const today = dayKey(new Date(now))

const all = computed(() => totals(progress.value))
const acc = computed(() => accuracy(progress.value))
const ready = useReadiness()
const examLine = computed(() => {
  const e = ready.value.exam
  if (!e) return 'pas de date'
  if (e.approx) return 'dans le mois'
  return e.daysUntil >= 0 ? `le ${e.dateText} (${e.inText})` : `le ${e.dateText} (passé)`
})
const best = computed(() => bestExam(progress.value))
const lessonsDone = computed(() => COURSES.flatMap(c => c.lessons).filter(l => progress.value.completions[l.id]).length)
const lessonsTotal = COURSES.reduce((n, c) => n + c.lessons.length, 0)

const days = computed(() => activity(progress.value, today, 14))
const peak = computed(() => Math.max(1, ...days.value.map(d => d.right + d.wrong)))
const WEEKDAY = ['D', 'L', 'M', 'M', 'J', 'V', 'S']
const weekday = (day: string) => { const [y, m, d] = day.split('-').map(Number) as [number, number, number]; return WEEKDAY[new Date(y, m - 1, d).getDay()] }

const fragile = computed(() => {
  const list = COURSES.map(c => ({ id: c.id, cards: [...new Set(c.lessons.flatMap(l => l.plan.cards))] }))
  return fragileUnits(progress.value, list, now).map((u) => {
    const i = COURSES.findIndex(c => c.id === u.id)
    return { ...u, label: `Unité ${i + 1}`, title: COURSES[i]!.title }
  })
})

/** Card name and unit, for the most missed list. */
function cardInfo(id: string) {
  const i = COURSES.findIndex(c => c.lessons.some(l => l.plan.cards.includes(id)))
  return i < 0 ? { name: id, unit: '' } : { name: COURSES[i]!.card(id).name, unit: `Unité ${i + 1}` }
}
const missed = computed(() => mostMissed(progress.value, 8).map(m => ({ ...m, ...cardInfo(m.cardId) })))
const exams = computed(() => progress.value.exams ?? [])
const shortDay = (day: string) => day.split('-').reverse().slice(0, 2).join('/')
const pct = (n: number, total: number) => (total ? n / total * 100 : 0)
</script>

<template>
  <div class="shell">
    <header class="top">
      <h1>Statistiques</h1>
    </header>

    <main class="body">
      <!-- Readiness -->
      <section class="card ready" aria-labelledby="ready-title">
        <h2 id="ready-title">Ta préparation à l’examen</h2>
        <p class="big">{{ ready.percent }} %</p>
        <div class="rbar" role="progressbar" :aria-valuenow="ready.percent" aria-valuemin="0" aria-valuemax="100" aria-label="Préparation à l’examen">
          <i :style="{ width: ready.percent + '%' }" />
        </div>
        <ul class="rlist">
          <li><UiIcon name="book" /> <b>Parcours</b> : {{ ready.path }} % des leçons faites</li>
          <li><UiIcon name="layers" /> <b>Fiches maîtrisées</b> : {{ ready.mastery }} % <small>(une fiche est sue quand tu la réussis encore une semaine après)</small></li>
          <li v-if="ready.lessonsLeft">
            <UiIcon name="clock" /> Encore <b>{{ ready.lessonsLeft }} leçon{{ ready.lessonsLeft > 1 ? 's' : '' }}</b> : fin du parcours <b>{{ ready.endText }}</b>
            <small v-if="ready.paceKnown">À ton rythme des deux dernières semaines : {{ ready.perDayText }} leçon{{ ready.perDay >= 2 ? 's' : '' }} nouvelle{{ ready.perDay >= 2 ? 's' : '' }} par jour. La date bouge avec toi.</small>
            <small v-else>Estimation à {{ ready.perDayText }} leçons par jour : elle s’adaptera à ton rythme dès tes prochaines leçons.</small>
            <small>Compte ensuite une dizaine de jours de révisions pour bien retenir les dernières fiches.</small>
          </li>
          <li v-else><UiIcon name="check" /> Toutes les leçons sont faites : continue l’entraînement pour ancrer les fiches.</li>
          <li class="examday">
            <UiIcon name="clock" /> <b>Examen</b> : {{ examLine }} · <NuxtLink to="/bienvenue?retour=stats" class="edit">Modifier</NuxtLink>
          </li>
          <li><UiIcon name="cap" /> <b>Le dernier pas</b> : réussir un examen blanc ({{ EXAM.maxErrors }} fautes au plus).<template v-if="best"> Meilleur : {{ best.total - best.errors }}/{{ best.total }} {{ best.passed ? '✓ reçu' : '' }}</template> · <NuxtLink :to="`/lecon/${EXAM_ID}`" class="edit">Passer un examen blanc</NuxtLink></li>
        </ul>
      </section>

      <!-- Summary -->
      <section class="tiles" aria-label="Résumé">
        <div class="tile"><b>{{ acc === null ? '–' : `${acc} %` }}</b><span><UiIcon name="target" :size="16" /> de bonnes réponses</span></div>
        <div class="tile"><b>{{ all.right + all.wrong }}</b><span><UiIcon name="pen" :size="16" /> réponses</span></div>
        <div class="tile"><b>{{ lessonsDone }} / {{ lessonsTotal }}</b><span><UiIcon name="book" :size="16" /> leçons finies</span></div>
        <div class="tile"><b>{{ exams.length }}</b><span><UiIcon name="cap" :size="16" /> examens blancs</span></div>
      </section>

      <!-- Activity -->
      <section class="card">
        <h2>Les 14 derniers jours</h2>
        <div class="chart" role="img" :aria-label="`Réponses par jour : ${days.map(d => `${shortDay(d.day)} ${d.right} justes ${d.wrong} fausses`).join(', ')}`">
          <div v-for="d in days" :key="d.day" class="col">
            <div class="stack" :style="{ height: pct(d.right + d.wrong, peak) + '%' }">
              <i class="wrong" :style="{ flexGrow: d.wrong }" />
              <i class="right" :style="{ flexGrow: d.right }" />
            </div>
            <span class="wd" :class="{ today: d.day === today }">{{ weekday(d.day) }}</span>
          </div>
        </div>
        <p class="legend"><span class="sw right" /> justes <span class="sw wrong" /> fausses</p>
      </section>

      <!-- Fragile units -->
      <section class="card">
        <h2>Tes thèmes les plus fragiles</h2>
        <p v-if="!fragile.length" class="empty">Réponds à quelques questions pour voir où tu perds des points.</p>
        <ol v-else class="units">
          <li v-for="u in fragile" :key="u.id">
            <div class="uhead">
              <span><small>{{ u.label }}</small> {{ u.title }}</span>
              <b>{{ u.accuracy }} %</b>
            </div>
            <p class="umeta">
              Bonnes réponses sur {{ u.answers }} questions<template v-if="u.weak"> · <UiIcon name="alert" :size="16" /> {{ u.weak }} fiche{{ u.weak > 1 ? 's' : '' }} à retravailler</template>
            </p>
            <NuxtLink :to="`/lecon/${PRACTICE_ID}?unite=${u.id}`" class="ubtn">M’entraîner sur ce thème</NuxtLink>
          </li>
        </ol>
        <p class="explain">
          Chaque bonne réponse fait monter une fiche d’un niveau et la fait revenir plus tard (1 jour, 3 jours, 1 semaine, 3 semaines).
          Chaque erreur la fait redescendre d’un niveau et la fait revenir tout de suite.
          Une fiche est <b>à retravailler</b> quand elle est à un niveau bas et qu’il est temps de la revoir.
        </p>
      </section>

      <!-- Most missed -->
      <section class="card">
        <h2>Tes erreurs les plus fréquentes</h2>
        <p v-if="!missed.length" class="empty">Pas encore d’erreur enregistrée. Bravo, ou à toi de jouer !</p>
        <ol v-else class="missed">
          <li v-for="m in missed" :key="m.cardId">
            <span class="mname">{{ m.name }} <small>{{ m.unit }}</small></span>
            <span class="mcount">✗ {{ m.wrong }} · {{ m.rate }} %</span>
          </li>
        </ol>
        <NuxtLink v-if="missed.length" :to="`/lecon/${PRACTICE_ID}`" class="btn">Les retravailler</NuxtLink>
      </section>

      <!-- Exams -->
      <section class="card">
        <h2>Examens blancs</h2>
        <p v-if="!exams.length" class="empty">Aucun examen blanc passé pour l’instant.</p>
        <ul v-else class="exams">
          <li v-for="(e, i) in exams" :key="i">
            <span>{{ shortDay(e.day) }}</span>
            <span class="ebar"><i :style="{ width: pct(e.total - e.errors, e.total) + '%' }" /></span>
            <b>{{ e.total - e.errors }}/{{ e.total }} {{ e.passed ? '✓' : '✗' }}</b>
          </li>
        </ul>
      </section>

      <p class="note">Les statistiques sont gardées sur ce téléphone, depuis la mise à jour du 18/11/2026.</p>
      <button type="button" class="reset" @click="onReset">
        {{ confirming ? 'Touche encore pour tout effacer' : 'Réinitialiser ma progression' }}
      </button>
    </main>
  </div>
</template>

<style scoped>
.top {
  position: sticky; top: 0; z-index: 5; display: flex; align-items: center; min-height: 56px; padding: 8px 12px;
  background: var(--bg);
}
.top h1 { flex: 1; margin: 0; font-size: 19px; font-weight: 700; text-align: center; }
.body { padding: 14px 16px 40px; display: flex; flex-direction: column; gap: 14px; }

.ready .big { margin: 0; font-size: 40px; font-weight: 700; color: var(--primary); text-align: center; }
.rbar { height: 14px; margin: 6px 0 12px; border-radius: 99px; overflow: hidden; background: var(--line); }
.rbar i { display: block; height: 100%; background: var(--primary); }
.rlist { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 15px; line-height: 1.4; }
.rlist small { display: block; color: var(--ink-mute); font-size: 13px; }
.tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.tile { padding: 12px; border: 2px solid var(--line); border-radius: 16px; background: var(--surface); text-align: center; }
.tile b { display: block; font-size: 24px; font-weight: 700; color: var(--primary); }
.tile span { font-size: 13px; color: var(--ink-mute); }

.card { padding: 16px; border: 2px solid var(--line); border-radius: 18px; background: var(--surface); }
.card h2 { margin: 0 0 12px; font-size: 18px; font-weight: 700; }
.empty, .note { margin: 0; font-size: 14px; font-weight: 500; color: var(--ink-mute); }
.note { text-align: center; }
.reset { align-self: center; min-height: 44px; border: 0; background: none; color: var(--ink-mute); font-size: 13px; text-decoration: underline; }
.card .btn { display: block; margin-top: 12px; text-align: center; text-decoration: none; line-height: 28px; }

.chart { display: flex; align-items: flex-end; gap: 4px; height: 130px; }
.col { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; gap: 4px; }
.stack { display: flex; flex-direction: column; width: 100%; min-height: 2px; border-radius: 4px; overflow: hidden; background: var(--line); }
.stack i { display: block; min-height: 0; }
.right { background: var(--ok-fill); }
.wrong { background: var(--ko-fill); }
.wd { font-size: 12px; color: var(--ink-mute); }
.wd.today { color: var(--primary); font-weight: 700; }
.legend { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin: 10px 0 0; font-size: 13px; color: var(--ink-mute); }
.sw { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-left: 6px; }
.sw.right { background: var(--ok-fill); } .sw.wrong { background: var(--ko-fill); }

.units { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 14px; }
.uhead { display: flex; justify-content: space-between; gap: 8px; font-size: 15px; }
.uhead small { color: var(--ink-mute); font-size: 12px; text-transform: uppercase; }
.explain { margin: 10px 0 0; font-size: 14px; line-height: 1.45; color: var(--ink-mute); }
.ubtn { display: inline-flex; align-items: center; min-height: 44px; color: var(--primary); font-size: 15px; font-weight: 600; }
.umeta { margin: 0; font-size: 13px; font-weight: 500; color: var(--ink-mute); }

.missed { margin: 0; padding: 0 0 0 22px; display: flex; flex-direction: column; gap: 8px; }
.missed li { font-size: 15px; }
.missed li::marker { color: var(--ink-mute); font-weight: 600; }
.mname { display: block; }
.mname small { color: var(--ink-mute); font-size: 12px; }
.mcount { font-size: 13px; color: var(--ko-text); }

.exams { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; }
.exams li { display: grid; grid-template-columns: 48px 1fr auto; align-items: center; gap: 10px; font-size: 14px; }
.ebar { height: 10px; border-radius: 99px; background: var(--line); overflow: hidden; }
.ebar i { display: block; height: 100%; background: var(--primary); }
/* Inline link with a 44 px touch area that does not push the line apart. */
.edit { display: inline-block; margin: -12px 0; padding: 12px 4px; color: var(--primary); font-weight: 600; }
</style>
