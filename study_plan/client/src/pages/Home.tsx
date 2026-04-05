import { useState, useEffect } from "react";
import { CheckCircle2, Circle, ChevronDown, ChevronUp, BookOpen, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

/**
 * Design Philosophy: Warm Progress Tracker
 * - Warm color palette (burnt orange, sage green, soft coral, cream)
 * - Celebrates progress with visual feedback and animations
 * - Organic, staggered layout with diagonal cards
 * - Poppins typography for warmth and approachability
 */

interface Task {
  id: string;
  date: string;
  day: string;
  watching: string;
  practice: string;
  completed: boolean;
  subject: "algebra" | "geometry";
}

interface Phase {
  id: string;
  name: string;
  color: string;
  startDate: string;
  endDate: string;
  tasks: Task[];
}

const PHASES: Phase[] = [
  {
    id: "phase1",
    name: "Phase 1: Foundations",
    color: "from-orange-400 to-orange-600",
    startDate: "Apr 3",
    endDate: "Apr 9",
    tasks: [
      {
        id: "1-1",
        date: "Apr 3",
        day: "Friday",
        watching: "Логарифмы — урок 1 (определение, log_a(b))",
        practice: "Вычисляем простые логарифмы, разбираем смысл",
        completed: false,
        subject: "algebra",
      },
      {
        id: "1-2",
        date: "Apr 3",
        day: "Friday",
        watching: "Расстояние от точки до плоскости. Теорема о трёх перпендикулярах",
        practice: "Разбираем теорему с чертежом, несложные задачи",
        completed: false,
        subject: "geometry",
      },
      {
        id: "1-3",
        date: "Apr 4",
        day: "Saturday",
        watching: "Свойства логарифмов — урок 1",
        practice: "Упрощаем выражения с log, тренируем формулы",
        completed: false,
        subject: "algebra",
      },
      {
        id: "1-4",
        date: "Apr 4",
        day: "Saturday",
        watching: "Угол между прямой и плоскостью",
        practice: "Находим углы, типовые задачи",
        completed: false,
        subject: "geometry",
      },
      {
        id: "1-5",
        date: "Apr 5",
        day: "Sunday",
        watching: "Свойства логарифмов — урок 2",
        practice: "Задачи на преобразование, мини-тест",
        completed: false,
        subject: "algebra",
      },
      {
        id: "1-6",
        date: "Apr 5",
        day: "Sunday",
        watching: "Двугранный угол. Перпендикулярность плоскостей",
        practice: "Строим двугранные углы, задачи",
        completed: false,
        subject: "geometry",
      },
      {
        id: "1-7",
        date: "Apr 6",
        day: "Monday",
        watching: "Десятичные и натуральные логарифмы",
        practice: "Переход к другому основанию, задачи",
        completed: false,
        subject: "algebra",
      },
      {
        id: "1-8",
        date: "Apr 6",
        day: "Monday",
        watching: "Решение задач по перпендикулярности",
        practice: "Решаем задачи с объяснением хода",
        completed: false,
        subject: "geometry",
      },
      {
        id: "1-9",
        date: "Apr 7",
        day: "Tuesday",
        watching: "Логарифмическая функция — урок 1 (график, ОДЗ)",
        practice: "Строим графики, разбираем свойства",
        completed: false,
        subject: "algebra",
      },
      {
        id: "1-10",
        date: "Apr 7",
        day: "Tuesday",
        watching: "Понятие многогранника. Призма. Площадь поверхности",
        practice: "Формулы призмы, задачи на поверхность",
        completed: false,
        subject: "geometry",
      },
      {
        id: "1-11",
        date: "Apr 8",
        day: "Wednesday",
        watching: "Логарифмические уравнения — урок 1",
        practice: "Решаем уравнения методом потенцирования",
        completed: false,
        subject: "algebra",
      },
      {
        id: "1-12",
        date: "Apr 8",
        day: "Wednesday",
        watching: "Пирамида. Правильная пирамида",
        practice: "Апофема, площадь, объём — разбираем вместе",
        completed: false,
        subject: "geometry",
      },
      {
        id: "1-13",
        date: "Apr 9",
        day: "Thursday",
        watching: "Логарифмические уравнения — урок 2",
        practice: "ОДЗ, замена переменной, сложные случаи",
        completed: false,
        subject: "algebra",
      },
      {
        id: "1-14",
        date: "Apr 9",
        day: "Thursday",
        watching: "Усечённая пирамида",
        practice: "Формулы, задачи на объём",
        completed: false,
        subject: "geometry",
      },
    ],
  },
  {
    id: "phase2",
    name: "Phase 2: Building Skills",
    color: "from-amber-400 to-orange-500",
    startDate: "Apr 10",
    endDate: "Apr 16",
    tasks: [
      {
        id: "2-1",
        date: "Apr 10",
        day: "Friday",
        watching: "Показательная функция — урок 1 (свойства, график)",
        practice: "Строим графики, определяем возрастание/убывание",
        completed: false,
        subject: "algebra",
      },
      {
        id: "2-2",
        date: "Apr 10",
        day: "Friday",
        watching: "Решение задач по многогранникам — урок 1",
        practice: "Задачи смешанного типа на призму",
        completed: false,
        subject: "geometry",
      },
      {
        id: "2-3",
        date: "Apr 11",
        day: "Saturday",
        watching: "Показательные уравнения — урок 1–2",
        practice: "Решаем уравнения, метод замены",
        completed: false,
        subject: "algebra",
      },
      {
        id: "2-4",
        date: "Apr 11",
        day: "Saturday",
        watching: "Решение задач по многогранникам — урок 2",
        practice: "Задачи на пирамиду, разбор ошибок",
        completed: false,
        subject: "geometry",
      },
      {
        id: "2-5",
        date: "Apr 12",
        day: "Sunday",
        watching: "Формулы сложения / Формулы двойного угла",
        practice: "Разбираем главные формулы, мини-тест на память",
        completed: false,
        subject: "algebra",
      },
      {
        id: "2-6",
        date: "Apr 12",
        day: "Sunday",
        watching: "Понятие вектора. Равенство векторов",
        practice: "Рисуем векторы, операции сложения",
        completed: false,
        subject: "geometry",
      },
      {
        id: "2-7",
        date: "Apr 13",
        day: "Monday",
        watching: "Формулы приведения / Сумма синусов и косинусов",
        practice: "Применяем в задачах на упрощение",
        completed: false,
        subject: "algebra",
      },
      {
        id: "2-8",
        date: "Apr 13",
        day: "Monday",
        watching: "Сложение и вычитание векторов",
        practice: "Задачи на геометрическое сложение",
        completed: false,
        subject: "geometry",
      },
      {
        id: "2-9",
        date: "Apr 14",
        day: "Tuesday",
        watching: "Уравнение cos x = a, sin x = a",
        practice: "Общие решения, задачи на уравнения",
        completed: false,
        subject: "algebra",
      },
      {
        id: "2-10",
        date: "Apr 14",
        day: "Tuesday",
        watching: "Умножение вектора на число",
        practice: "Линейные комбинации, задачи",
        completed: false,
        subject: "geometry",
      },
      {
        id: "2-11",
        date: "Apr 15",
        day: "Wednesday",
        watching: "Уравнение tg x = a / Решение тригон. уравнений",
        practice: "Комбинированные задачи",
        completed: false,
        subject: "algebra",
      },
      {
        id: "2-12",
        date: "Apr 15",
        day: "Wednesday",
        watching: "Компланарные векторы. Правило параллелепипеда",
        practice: "Разложение по трём некомпланарным",
        completed: false,
        subject: "geometry",
      },
      {
        id: "2-13",
        date: "Apr 16",
        day: "Thursday",
        watching: "Арифм. и геом. прогрессии",
        practice: "Формулы, задачи на суммы",
        completed: false,
        subject: "algebra",
      },
      {
        id: "2-14",
        date: "Apr 16",
        day: "Thursday",
        watching: "Решение задач по теме перпендикулярность (повторение)",
        practice: "Закрепляем сложные моменты",
        completed: false,
        subject: "geometry",
      },
    ],
  },
  {
    id: "phase3",
    name: "Phase 3: Exam Prep",
    color: "from-green-400 to-emerald-600",
    startDate: "Apr 17",
    endDate: "Apr 21",
    tasks: [
      {
        id: "3-1",
        date: "Apr 17",
        day: "Friday",
        watching: "Повтори логарифмы — урок 4 / любой сложный",
        practice: "Имитация экзаменационных задач по логарифмам",
        completed: false,
        subject: "algebra",
      },
      {
        id: "3-2",
        date: "Apr 17",
        day: "Friday",
        watching: "Решение задач смешанного типа",
        practice: "Перпендикулярность + многогранники",
        completed: false,
        subject: "geometry",
      },
      {
        id: "3-3",
        date: "Apr 18",
        day: "Saturday",
        watching: "Повтори показательную + тригонометрию",
        practice: "Смешанные задачи по всем темам",
        completed: false,
        subject: "algebra",
      },
      {
        id: "3-4",
        date: "Apr 18",
        day: "Saturday",
        watching: "Решение задач смешанного типа",
        practice: "Перпендикулярность + многогранники",
        completed: false,
        subject: "geometry",
      },
      {
        id: "3-5",
        date: "Apr 19",
        day: "Sunday",
        watching: "Последовательности: бесконечно убывающая прогрессия",
        practice: "Задачи с прогрессиями, формула сложных %",
        completed: false,
        subject: "algebra",
      },
      {
        id: "3-6",
        date: "Apr 19",
        day: "Sunday",
        watching: "Решение задач смешанного типа",
        practice: "Перпендикулярность + многогранники",
        completed: false,
        subject: "geometry",
      },
      {
        id: "3-7",
        date: "Apr 20",
        day: "Monday",
        watching: "—",
        practice: "🎯 Полный пробный экзамен по алгебре",
        completed: false,
        subject: "algebra",
      },
      {
        id: "3-8",
        date: "Apr 20",
        day: "Monday",
        watching: "—",
        practice: "Векторы — закрепление основных задач",
        completed: false,
        subject: "geometry",
      },
      {
        id: "3-9",
        date: "Apr 21",
        day: "Tuesday",
        watching: "🎯 ЭКЗАМЕН ПО АЛГЕБРЕ",
        practice: "Экзамен",
        completed: false,
        subject: "algebra",
      },
    ],
  },
  {
    id: "phase4",
    name: "Phase 4: Final Sprint",
    color: "from-teal-400 to-green-600",
    startDate: "Apr 22",
    endDate: "Apr 23",
    tasks: [
      {
        id: "4-1",
        date: "Apr 22",
        day: "Wednesday",
        watching: "Полный пробный экзамен по геометрии",
        practice: "Разбираем все задачи",
        completed: false,
        subject: "geometry",
      },
      {
        id: "4-2",
        date: "Apr 23",
        day: "Thursday",
        watching: "🎯 ЭКЗАМЕН ПО ГЕОМЕТРИИ",
        practice: "Экзамен",
        completed: false,
        subject: "geometry",
      },
    ],
  },
];

export default function Home() {
  const [phases, setPhases] = useState<Phase[]>(PHASES);
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set(["phase1"]));
  const [showConfetti, setShowConfetti] = useState(false);

  const togglePhase = (phaseId: string) => {
    const newExpanded = new Set(expandedPhases);
    if (newExpanded.has(phaseId)) {
      newExpanded.delete(phaseId);
    } else {
      newExpanded.add(phaseId);
    }
    setExpandedPhases(newExpanded);
  };

  const toggleTask = (phaseId: string, taskId: string) => {
    setPhases(
      phases.map((phase) => {
        if (phase.id === phaseId) {
          return {
            ...phase,
            tasks: phase.tasks.map((task) => {
              if (task.id === taskId) {
                return { ...task, completed: !task.completed };
              }
              return task;
            }),
          };
        }
        return phase;
      })
    );

    // Trigger confetti animation
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1000);
  };

  const calculateProgress = (subject: "algebra" | "geometry") => {
    const allTasks = phases.flatMap((p) => p.tasks);
    const subjectTasks = allTasks.filter((t) => t.subject === subject);
    const completedTasks = subjectTasks.filter((t) => t.completed);
    return subjectTasks.length > 0 ? (completedTasks.length / subjectTasks.length) * 100 : 0;
  };

  const algebraProgress = calculateProgress("algebra");
  const geometryProgress = calculateProgress("geometry");

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663470853125/h2k6WsTszyr8Bfdhz6vw9z/study_celebration_confetti-gt6ktzk5YAMnGSXAujp3sD.webp"
            alt="celebration"
            className="absolute left-1/2 top-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 animate-bounce opacity-80"
          />
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-orange-100 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-orange-900">Study Plan</h1>
                <p className="text-sm text-orange-700">Algebra & Geometry Exam Prep</p>
              </div>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-orange-600" />
                  <span className="font-semibold text-gray-700">Algebra</span>
                </div>
                <span className="text-sm font-bold text-orange-600">{Math.round(algebraProgress)}%</span>
              </div>
              <Progress value={algebraProgress} className="h-2 bg-orange-100" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-gray-700">Geometry</span>
                </div>
                <span className="text-sm font-bold text-green-600">{Math.round(geometryProgress)}%</span>
              </div>
              <Progress value={geometryProgress} className="h-2 bg-green-100" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          {phases.map((phase, phaseIndex) => (
            <div
              key={phase.id}
              className="transform transition-all duration-300"
              style={{
                transform: `translateX(${phaseIndex % 2 === 0 ? "-20px" : "20px"})`,
              }}
            >
              <Card className="overflow-hidden border-2 border-orange-200 shadow-lg hover:shadow-xl transition-shadow">
                {/* Phase Header */}
                <button
                  onClick={() => togglePhase(phase.id)}
                  className="w-full p-6 bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 transition-all text-white flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className="text-3xl font-bold opacity-80">{phaseIndex + 1}</div>
                    <div>
                      <h2 className="text-xl font-bold">{phase.name}</h2>
                      <p className="text-sm opacity-90">
                        {phase.startDate} — {phase.endDate}
                      </p>
                    </div>
                  </div>
                  <div className="group-hover:translate-y-1 transition-transform">
                    {expandedPhases.has(phase.id) ? (
                      <ChevronUp className="w-6 h-6" />
                    ) : (
                      <ChevronDown className="w-6 h-6" />
                    )}
                  </div>
                </button>

                {/* Phase Tasks */}
                {expandedPhases.has(phase.id) && (
                  <div className="p-6 bg-white space-y-4">
                    {phase.tasks.map((task, taskIndex) => (
                      <div
                        key={task.id}
                        className="group p-4 rounded-lg border-2 border-orange-100 hover:border-orange-300 hover:bg-orange-50/50 transition-all cursor-pointer"
                        onClick={() => toggleTask(phase.id, task.id)}
                      >
                        <div className="flex gap-4">
                          {/* Checkbox */}
                          <div className="flex-shrink-0 pt-1">
                            {task.completed ? (
                              <CheckCircle2 className="w-6 h-6 text-green-500 animate-bounce" />
                            ) : (
                              <Circle className="w-6 h-6 text-orange-300 group-hover:text-orange-400 transition-colors" />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4 mb-2">
                              <div>
                                <p className="text-sm font-semibold text-orange-600">
                                  {task.date} • {task.day}
                                </p>
                                <p className={`text-sm font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-700"}`}>
                                  {task.subject === "algebra" ? "📐 Algebra" : "🔺 Geometry"}
                                </p>
                              </div>
                              <span className={`text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap ${
                                task.subject === "algebra"
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-green-100 text-green-700"
                              }`}>
                                {task.subject === "algebra" ? "Algebra" : "Geometry"}
                              </span>
                            </div>

                            {/* Tasks Details */}
                            <div className="space-y-2">
                              <div className={`text-sm ${task.completed ? "line-through text-gray-400" : "text-gray-600"}`}>
                                <span className="font-semibold text-orange-700">📺 Watch:</span> {task.watching}
                              </div>
                              <div className={`text-sm ${task.completed ? "line-through text-gray-400" : "text-gray-600"}`}>
                                <span className="font-semibold text-green-700">✍️ Practice:</span> {task.practice}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          ))}
        </div>

        {/* Motivational Footer */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 rounded-2xl bg-gradient-to-r from-orange-100 to-amber-100 border-2 border-orange-200">
            <p className="text-lg font-bold text-orange-900 mb-2">You've got this! 🚀</p>
            <p className="text-sm text-orange-700">
              Complete each task, celebrate your progress, and ace those exams!
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
