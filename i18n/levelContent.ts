import { getLevelById } from "@/data/levels";
import type { LanguageCode } from "@/i18n/translations";

type LevelText = {
  title: string;
  description: string;
  concept: string;
  objective: string;
  enemyName: string;
  enemySpecialName: string;
  enemySpecialMechanic: string;
  enemyIntention: string;
};

const ruLevels: Record<number, Partial<LevelText>> = {
  1: {
    title: "Первое заклинание",
    description: "Изучи, что команды выполняются в том порядке, в котором ты их ставишь.",
    concept: "Последовательность",
    objective: "Используй attack() два раза, чтобы ранить гоблина.",
    enemyName: "Нулевой гоблин",
    enemySpecialName: "Нулевой царап",
    enemySpecialMechanic: "Обычная контратака после каждого незавершённого заклинания.",
    enemyIntention: "Нулевой гоблин атакует на 3 урона.",
  },
  2: {
    title: "Логика щита",
    description: "Построй защитный план перед ударом врага.",
    concept: "Условия",
    objective: "Используй shield() до атаки врага.",
    enemyName: "Ифрит логики",
    enemySpecialName: "Ветвящееся пламя",
    enemySpecialMechanic: "Прямой урон снижается на 50%. Условные атаки наносят полный урон.",
    enemyIntention: "Ифрит ослабит прямые атаки, если не использовать условия.",
  },
  3: {
    title: "Руна цикла",
    description: "Повторяй одну команду вместо ручного повторения карт.",
    concept: "Циклы",
    objective: "Используй циклы минимум 2 раза и победи Змея цикла.",
    enemyName: "Змей цикла",
    enemySpecialName: "Восстанавливающее кольцо",
    enemySpecialMechanic: "Восстанавливает 4 HP, если за ход не был использован цикл.",
    enemyIntention: "Змей восстановится, если ты не используешь цикл.",
  },
  4: {
    title: "Стратегия лечения",
    description: "Комбинируй атаки, защиту и условное лечение.",
    concept: "Комбинированные команды",
    objective: "Используй if hero.hp < 8: heal() в правильный момент.",
  },
  5: {
    title: "Лес багов",
    description: "Найди испорченную логику и очисти её перед атакой.",
    concept: "Отладка",
    objective: "Найди баг в сломанном заклинании и исправь его.",
  },
  6: {
    title: "Пещера массивов",
    description: "Используй список рун, чтобы планировать несколько действий.",
    concept: "Списки / массивы",
    objective: "Используй массив или список рун для серии заклинаний.",
  },
  7: {
    title: "Башня сортировки",
    description: "Расположи повреждённые руны так, чтобы заклинание сработало правильно.",
    concept: "Базовая сортировка",
    objective: "Отсортируй повреждённые руны в правильном порядке.",
    enemyName: "Дракон сортировки",
    enemySpecialName: "Упорядоченная чешуя",
    enemySpecialMechanic: "Сопротивляется урону, пока руны не отсортированы.",
    enemyIntention: "Дракон накажет неупорядоченные заклинания.",
  },
  8: {
    title: "Дракон алгоритма",
    description: "Объедини поиск, порядок, условия, циклы и отладку.",
    concept: "Алгоритмическое мышление",
    objective: "Объедини последовательность, условие, цикл и отладку, чтобы победить босса.",
  },
  9: {
    title: "Дракон синтаксиса",
    description: "Многофазный финальный босс для последовательности, условий, циклов и отладки.",
    concept: "Финальный алгоритм",
    objective: "Найди слабость, очисти порчу, отсортируй руны и заверши циклом.",
  },
};

const localizedLevels: Partial<Record<LanguageCode, Record<number, Partial<LevelText>>>> = {
  ru: ruLevels,
};

export function getLocalizedLevelText(levelId: number, language: LanguageCode): LevelText {
  const level = getLevelById(levelId);
  const override = localizedLevels[language]?.[levelId] ?? {};

  return {
    title: override.title ?? level.title,
    description: override.description ?? level.description,
    concept: override.concept ?? level.concept,
    objective: override.objective ?? level.objective,
    enemyName: override.enemyName ?? level.enemy.name,
    enemySpecialName: override.enemySpecialName ?? level.enemy.specialName,
    enemySpecialMechanic: override.enemySpecialMechanic ?? level.enemy.specialMechanic,
    enemyIntention: override.enemyIntention ?? level.enemy.intention,
  };
}
