import { artifacts } from "@/data/artifacts";
import { characterClasses } from "@/data/classes";
import { rewardCopy } from "@/data/rewards";
import type { ArtifactId, CharacterClassId, RewardId } from "@/types/game";
import type { LanguageCode } from "@/i18n/translations";

type Copy = { name: string; description: string };

const classCopy: Record<LanguageCode, Record<CharacterClassId, Copy>> = {
  en: Object.fromEntries(characterClasses.map((item) => [item.id, { name: item.name, description: item.description }])) as Record<CharacterClassId, Copy>,
  ru: {
    logicKnight: { name: "Рыцарь логики", description: "Условные заклинания наносят +2 урона." },
    loopDruid: { name: "Друид циклов", description: "Циклические заклинания стоят на 1 ману меньше." },
    debugMage: { name: "Маг отладки", description: "cleanseBug() сильнее снижает порчу." },
    syntaxRogue: { name: "Синтаксический плут", description: "attack() наносит +1 урона, но ошибки дают больше порчи." },
  },
  kk: {
    logicKnight: { name: "Логика серісі", description: "Шартты сиқырлар +2 зиян келтіреді." },
    loopDruid: { name: "Цикл друиді", description: "Цикл сиқырлары 1 манаға арзанырақ." },
    debugMage: { name: "Түзету магы", description: "cleanseBug() бүлінуді көбірек азайтады." },
    syntaxRogue: { name: "Синтаксис айлакері", description: "attack() +1 зиян береді, бірақ қателер көбірек бүлдіреді." },
  },
  tr: {
    logicKnight: { name: "Mantık Şövalyesi", description: "Koşullu büyüler +2 hasar verir." },
    loopDruid: { name: "Döngü Druidi", description: "Döngü büyüleri 1 mana daha ucuzdur." },
    debugMage: { name: "Hata Ayıklama Büyücüsü", description: "cleanseBug() bozulmayı daha fazla azaltır." },
    syntaxRogue: { name: "Sözdizimi Hırsızı", description: "attack() +1 hasar verir, fakat hatalar daha çok bozulma ekler." },
  },
  es: {
    logicKnight: { name: "Caballero lógico", description: "Los hechizos condicionales hacen +2 de daño." },
    loopDruid: { name: "Druida de bucles", description: "Los hechizos de bucle cuestan 1 maná menos." },
    debugMage: { name: "Mago depurador", description: "cleanseBug() reduce más corrupción." },
    syntaxRogue: { name: "Pícaro sintáctico", description: "attack() hace +1 de daño, pero los errores añaden más corrupción." },
  },
};

const artifactCopy: Record<LanguageCode, Record<ArtifactId, Copy>> = {
  en: Object.fromEntries(artifacts.map((item) => [item.id, { name: item.name, description: item.description }])) as Record<ArtifactId, Copy>,
  ru: {
    amuletCleanCode: { name: "Амулет чистого кода", description: "Каждый бой начинается с порчей на 10 меньше." },
    loopRing: { name: "Кольцо цикла", description: "Первый цикл за ход стоит на 1 ману меньше." },
    shieldCompiler: { name: "Компилятор щита", description: "shield() блокирует на 1 урон больше." },
    debugLantern: { name: "Фонарь отладки", description: "cleanseBug() убирает дополнительную порчу." },
    syntaxBlade: { name: "Синтаксический клинок", description: "attack() наносит +1 урона." },
  },
  kk: {
    amuletCleanCode: { name: "Таза код тұмары", description: "Әр ұрыс 10-ға аз бүлінумен басталады." },
    loopRing: { name: "Цикл сақинасы", description: "Әр жүрістегі бірінші цикл 1 манаға арзанырақ." },
    shieldCompiler: { name: "Қалқан компиляторы", description: "shield() 1 зиянды артық бөгейді." },
    debugLantern: { name: "Түзету шамы", description: "cleanseBug() қосымша бүлінуді алып тастайды." },
    syntaxBlade: { name: "Синтаксис жүзі", description: "attack() +1 зиян береді." },
  },
  tr: {
    amuletCleanCode: { name: "Temiz Kod Muskası", description: "Her savaşa 10 daha az bozulmayla başlarsın." },
    loopRing: { name: "Döngü Yüzüğü", description: "Her turdaki ilk döngü 1 mana daha ucuzdur." },
    shieldCompiler: { name: "Kalkan Derleyici", description: "shield() +1 hasar daha engeller." },
    debugLantern: { name: "Hata Ayıklama Feneri", description: "cleanseBug() ek bozulma temizler." },
    syntaxBlade: { name: "Sözdizimi Kılıcı", description: "attack() +1 hasar verir." },
  },
  es: {
    amuletCleanCode: { name: "Amuleto de código limpio", description: "Cada batalla empieza con 10 menos de corrupción." },
    loopRing: { name: "Anillo de bucle", description: "El primer bucle de cada turno cuesta 1 maná menos." },
    shieldCompiler: { name: "Compilador de escudo", description: "shield() bloquea +1 de daño." },
    debugLantern: { name: "Linterna depuradora", description: "cleanseBug() elimina corrupción extra." },
    syntaxBlade: { name: "Hoja sintáctica", description: "attack() hace +1 de daño." },
  },
};

const rewardLocalized: Record<LanguageCode, Record<RewardId, { title: string; description: string }>> = {
  en: rewardCopy,
  ru: {
    increaseMana: { title: "+1 к максимуму маны", description: "Начинай каждый ход с одной дополнительной маной." },
    increaseMaxHp: { title: "+3 к максимуму HP", description: "Увеличивает здоровье героя для будущих боёв." },
    unlockPowerAttack: { title: "Открыть powerAttack()", description: "Добавляет сильную атакующую карту в будущие уровни." },
    increaseAttackDamage: { title: "+1 к урону attack()", description: "Базовые атаки становятся сильнее." },
    reduceStartingCorruption: { title: "-10 стартовой порчи", description: "Будущие бои начинаются чище." },
    improveShield: { title: "+1 к shield()", description: "Защитные заклинания блокируют больше урона." },
  },
  kk: {
    increaseMana: { title: "+1 максимум мана", description: "Әр жүрісті бір қосымша манамен баста." },
    increaseMaxHp: { title: "+3 максимум HP", description: "Келесі ұрыстарға батырдың HP мөлшерін арттырады." },
    unlockPowerAttack: { title: "powerAttack() ашу", description: "Келесі деңгейлерге күшті шабуыл картасын қосады." },
    increaseAttackDamage: { title: "attack() +1 зиян", description: "Негізгі шабуылдар күшейеді." },
    reduceStartingCorruption: { title: "-10 бастапқы бүліну", description: "Келесі ұрыстар таза басталады." },
    improveShield: { title: "shield() +1", description: "Қорғаныс сиқырлары көбірек зиян бөгейді." },
  },
  tr: {
    increaseMana: { title: "+1 Maksimum Mana", description: "Her tura bir ekstra mana ile başla." },
    increaseMaxHp: { title: "+3 Maksimum HP", description: "Gelecek savaşlar için kahramanın canını artırır." },
    unlockPowerAttack: { title: "powerAttack() Aç", description: "Gelecek seviyelere güçlü saldırı kartı ekler." },
    increaseAttackDamage: { title: "attack() +1 Hasar", description: "Temel saldırılar güçlenir." },
    reduceStartingCorruption: { title: "-10 Başlangıç Bozulması", description: "Gelecek savaşlar daha temiz başlar." },
    improveShield: { title: "shield() +1", description: "Savunma büyüleri daha fazla hasar engeller." },
  },
  es: {
    increaseMana: { title: "+1 Maná máximo", description: "Empieza cada turno con un maná extra." },
    increaseMaxHp: { title: "+3 HP máximo", description: "Aumenta la vida del héroe para futuras batallas." },
    unlockPowerAttack: { title: "Desbloquear powerAttack()", description: "Añade una carta ofensiva fuerte a futuros niveles." },
    increaseAttackDamage: { title: "attack() +1 daño", description: "Los ataques básicos son más fuertes." },
    reduceStartingCorruption: { title: "-10 corrupción inicial", description: "Las futuras batallas empiezan más limpias." },
    improveShield: { title: "shield() +1", description: "Los hechizos defensivos bloquean más daño." },
  },
};

export function getClassCopy(classId: CharacterClassId, language: LanguageCode) {
  return classCopy[language][classId];
}

export function getArtifactCopy(artifactId: ArtifactId, language: LanguageCode) {
  return artifactCopy[language][artifactId];
}

export function getRewardCopy(rewardId: RewardId, language: LanguageCode) {
  return rewardLocalized[language][rewardId];
}
