"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  Briefcase,
  TrendingUp,
  Palette,
  Rocket,
  Sparkles,
  Clock,
  Target,
  MessageCircle,
  BarChart3,
  FolderOpen,
  Search,
  Smartphone,
  FileEdit,
  Bell,
  FileText,
  RefreshCw,
  MessageSquare,
  Mail,
  Sheet,
  BookOpen,
  Hash,
  Check,
  ArrowLeft,
  ArrowRight,
  User,
  Users,
  Zap,
  SkipForward,
  Loader2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Types
type UserType = "individual" | "team" | null;

interface OptionType {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

interface StepType {
  id: string;
  title: string;
  subtitle: string;
  question: string;
  questionSubtitle: string;
  icon: LucideIcon;
  options: OptionType[];
  multiSelect: boolean;
}

// Watermark Logo Component - beautiful subtle background pattern like Untitled UI
function WatermarkLogo() {
  return (
    <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden pointer-events-none">
      {/* Main large watermark */}
      <svg
        className="absolute -bottom-32 -left-16 w-[420px] h-[420px]"
        viewBox="0 0 100 100"
        fill="none"
      >
        {/* Outer shape */}
        <path
          d="M50 5 L95 85 L5 85 Z"
          stroke="rgba(0,0,0,0.04)"
          strokeWidth="3"
          fill="none"
        />
        {/* Middle shape */}
        <path
          d="M50 20 L82 75 L18 75 Z"
          stroke="rgba(0,0,0,0.03)"
          strokeWidth="2.5"
          fill="none"
        />
        {/* Inner shape */}
        <path
          d="M50 35 L70 65 L30 65 Z"
          stroke="rgba(0,0,0,0.02)"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
}

// Logo Component
function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
        <Zap className="w-4 h-4 text-white" />
      </div>
      <span className="text-lg font-semibold text-gray-900">Work AI</span>
    </div>
  );
}

// Options data
const ROLE_OPTIONS: OptionType[] = [
  { id: "agency", label: "Agency Owner", description: "Managing multiple clients", icon: Building2, color: "text-rose-600 bg-rose-50" },
  { id: "freelancer", label: "Freelancer", description: "Working independently", icon: Briefcase, color: "text-amber-600 bg-amber-50" },
  { id: "sales", label: "Sales Professional", description: "Closing deals & leads", icon: TrendingUp, color: "text-blue-600 bg-blue-50" },
  { id: "creator", label: "Content Creator", description: "Creating & engaging", icon: Palette, color: "text-orange-600 bg-orange-50" },
  { id: "founder", label: "Founder / Startup", description: "Building a business", icon: Rocket, color: "text-violet-600 bg-violet-50" },
  { id: "other", label: "Other", description: "Something else", icon: Sparkles, color: "text-emerald-600 bg-emerald-50" },
];

const GOAL_OPTIONS: OptionType[] = [
  { id: "save-time", label: "Save Time", description: "Automate repetitive tasks", icon: Clock, color: "text-sky-600 bg-sky-50" },
  { id: "more-leads", label: "Get More Leads", description: "Capture & manage leads", icon: Target, color: "text-rose-600 bg-rose-50" },
  { id: "better-engagement", label: "Better Engagement", description: "Reply faster to messages", icon: MessageCircle, color: "text-violet-600 bg-violet-50" },
  { id: "scale-business", label: "Scale Business", description: "Handle more without hiring", icon: BarChart3, color: "text-emerald-600 bg-emerald-50" },
  { id: "organize-work", label: "Organize Work", description: "Keep everything in sync", icon: FolderOpen, color: "text-amber-600 bg-amber-50" },
  { id: "explore", label: "Just Exploring", description: "See what's possible", icon: Search, color: "text-slate-600 bg-slate-50" },
];

const PAIN_OPTIONS: OptionType[] = [
  { id: "too-many-dms", label: "Too Many DMs", description: "Can't keep up with messages", icon: Smartphone, color: "text-pink-600 bg-pink-50" },
  { id: "manual-data", label: "Manual Data Entry", description: "Copy-pasting everywhere", icon: FileEdit, color: "text-orange-600 bg-orange-50" },
  { id: "follow-ups", label: "Missing Follow-ups", description: "Leads slip through cracks", icon: Bell, color: "text-red-600 bg-red-50" },
  { id: "reports", label: "Creating Reports", description: "Spending hours on reports", icon: FileText, color: "text-indigo-600 bg-indigo-50" },
  { id: "switching-tools", label: "Tool Switching", description: "Too many apps to manage", icon: RefreshCw, color: "text-teal-600 bg-teal-50" },
  { id: "other", label: "Something Else", description: "Tell us more", icon: MessageSquare, color: "text-gray-600 bg-gray-50" },
];

const TOOL_OPTIONS: OptionType[] = [
  { id: "gmail", label: "Gmail", description: "Email & calendar", icon: Mail, color: "text-red-600 bg-red-50" },
  { id: "instagram", label: "Instagram", description: "Social media", icon: Smartphone, color: "text-pink-600 bg-pink-50" },
  { id: "sheets", label: "Google Sheets", description: "Spreadsheets", icon: Sheet, color: "text-green-600 bg-green-50" },
  { id: "notion", label: "Notion", description: "Notes & docs", icon: BookOpen, color: "text-stone-600 bg-stone-100" },
  { id: "slack", label: "Slack", description: "Team chat", icon: Hash, color: "text-purple-600 bg-purple-50" },
  { id: "whatsapp", label: "WhatsApp", description: "Messaging", icon: MessageCircle, color: "text-emerald-600 bg-emerald-50" },
  { id: "linkedin", label: "LinkedIn", description: "Professional network", icon: Briefcase, color: "text-blue-600 bg-blue-50" },
  { id: "twitter", label: "Twitter/X", description: "Social media", icon: MessageSquare, color: "text-sky-600 bg-sky-50" },
];

const ONBOARDING_STEPS: StepType[] = [
  {
    id: "role",
    title: "Your role",
    subtitle: "Tell us about yourself",
    question: "What best describes your role?",
    questionSubtitle: "This helps us personalize your experience",
    icon: User,
    options: ROLE_OPTIONS,
    multiSelect: false,
  },
  {
    id: "goals",
    title: "Your goals",
    subtitle: "What do you want to achieve",
    question: "What's your main goal?",
    questionSubtitle: "We'll prioritize features that help you achieve this",
    icon: Target,
    options: GOAL_OPTIONS,
    multiSelect: false,
  },
  {
    id: "pain",
    title: "Pain points",
    subtitle: "What's slowing you down",
    question: "What's your biggest pain point?",
    questionSubtitle: "We'll create AI workers to solve this first",
    icon: Zap,
    options: PAIN_OPTIONS,
    multiSelect: false,
  },
  {
    id: "tools",
    title: "Your tools",
    subtitle: "Connect your workflow",
    question: "Which tools do you use most?",
    questionSubtitle: "Select all that apply - we'll connect to these",
    icon: FolderOpen,
    options: TOOL_OPTIONS,
    multiSelect: true,
  },
];

// Step indicator in sidebar - exactly like Untitled UI reference
function StepIndicator({
  step,
  index,
  currentStep,
  isLast,
}: {
  step: StepType;
  index: number;
  currentStep: number;
  isLast: boolean;
}) {
  const isCompleted = index < currentStep;
  const isCurrent = index === currentStep;
  const Icon = step.icon;

  return (
    <div className="relative flex items-start gap-4">
      {/* Vertical line - runs through all steps */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 w-[2px] h-[52px] bg-gray-200">
          <motion.div
            className="absolute inset-x-0 top-0 bg-emerald-500 rounded-full"
            initial={{ height: "0%" }}
            animate={{ height: isCompleted ? "100%" : "0%" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      )}

      {/* Icon circle */}
      <motion.div
        className={`
          relative z-10 w-10 h-10 rounded-full flex items-center justify-center
          border-2 transition-all duration-300
          ${isCompleted 
            ? "bg-emerald-500 border-emerald-500" 
            : isCurrent 
              ? "bg-white border-gray-300" 
              : "bg-gray-50 border-gray-200"
          }
        `}
      >
        {isCompleted ? (
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Check className="w-5 h-5 text-white" strokeWidth={2.5} />
          </motion.div>
        ) : (
          <Icon className={`w-5 h-5 ${isCurrent ? "text-gray-700" : "text-gray-400"}`} />
        )}
      </motion.div>

      {/* Text content */}
      <div className="pt-1.5 pb-8">
        <motion.p
          animate={{ 
            color: isCurrent ? "#111827" : isCompleted ? "#374151" : "#9ca3af",
            fontWeight: isCurrent ? 600 : 500
          }}
          className="text-sm leading-tight"
        >
          {step.title}
        </motion.p>
        <motion.p
          animate={{ 
            color: isCurrent ? "#6b7280" : isCompleted ? "#9ca3af" : "#d1d5db" 
          }}
          className="text-sm mt-0.5"
        >
          {step.subtitle}
        </motion.p>
      </div>
    </div>
  );
}

// Progress dots at bottom - like the reference
function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-2">
      {[...Array(total)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i === current ? 32 : 8,
            backgroundColor: i === current ? "#10b981" : i < current ? "#10b981" : "#e5e7eb",
          }}
          className="h-2 rounded-full"
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  );
}

// Selection Card - Clean aesthetic style
function SelectionCard({
  option,
  isSelected,
  onClick,
  index,
}: {
  option: OptionType;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}) {
  const Icon = option.icon;
  const [bgColor, textColor] = option.color.split(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        group relative p-5 rounded-2xl cursor-pointer
        transition-all duration-300 ease-out
        ${isSelected
          ? "bg-gray-50 ring-2 ring-gray-900"
          : "bg-gray-50/50 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
        }
      `}
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${bgColor} transition-transform duration-300 group-hover:scale-105`}>
          <Icon className={`w-5 h-5 ${textColor}`} />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-[15px] leading-tight">{option.label}</p>
          <p className="text-sm text-gray-500 mt-0.5">{option.description}</p>
        </div>

        {/* Checkbox */}
        <div
          className={`
            w-5 h-5 rounded-full flex items-center justify-center shrink-0
            transition-all duration-300
            ${isSelected 
              ? "bg-emerald-500" 
              : "border-2 border-gray-300 group-hover:border-gray-400"
            }
          `}
        >
          <AnimatePresence>
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                <Check className="w-3 h-3 text-white" strokeWidth={3} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// Sidebar step for welcome screen
interface WelcomeStepProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  isActive: boolean;
  isLast: boolean;
}

function WelcomeSidebarStep({ icon: Icon, title, subtitle, isActive, isLast }: WelcomeStepProps) {
  return (
    <div className="relative flex items-start gap-4">
      {/* Vertical line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 w-[2px] h-[52px] bg-gray-200" />
      )}

      {/* Icon circle */}
      <div
        className={`
          relative z-10 w-10 h-10 rounded-full flex items-center justify-center
          border-2 transition-all duration-300
          ${isActive 
            ? "bg-emerald-500 border-emerald-500" 
            : "bg-gray-50 border-gray-200"
          }
        `}
      >
        <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-400"}`} />
      </div>

      {/* Text content */}
      <div className="pt-1.5 pb-8">
        <p className={`text-sm leading-tight ${isActive ? "font-semibold text-gray-900" : "font-medium text-gray-400"}`}>
          {title}
        </p>
        <p className={`text-sm mt-0.5 ${isActive ? "text-gray-500" : "text-gray-300"}`}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

// User Type Selection - First screen
function UserTypeSelection({ onSelect, onSkip }: { onSelect: (type: UserType) => void; onSkip: () => void }) {
  const [selected, setSelected] = useState<UserType>(null);

  const welcomeSteps = [
    { icon: Zap, title: "Welcome", subtitle: "Choose how you'll use Work AI", isActive: true },
    { icon: User, title: "Your role", subtitle: "Tell us about yourself", isActive: false },
    { icon: Target, title: "Your goals", subtitle: "What do you want to achieve", isActive: false },
    { icon: FolderOpen, title: "Your tools", subtitle: "Connect your workflow", isActive: false },
  ];

  return (
    <div className="min-h-screen w-full bg-gray-100 p-3 lg:p-4 flex flex-col lg:flex-row">
      {/* Mobile Progress Bar */}
      <MobileProgressBar current={0} total={5} />

      {/* Left Panel - Rounded Sidebar */}
      <div className="hidden lg:flex lg:w-[380px] bg-gray-50 relative flex-col p-8 rounded-3xl">
        <WatermarkLogo />
        <div className="relative z-10">
          <Logo />
        </div>

        <div className="flex-1 flex flex-col justify-center relative z-10 py-12">
          <div>
            {welcomeSteps.map((s, index) => (
              <WelcomeSidebarStep
                key={index}
                icon={s.icon}
                title={s.title}
                subtitle={s.subtitle}
                isActive={s.isActive}
                isLast={index === welcomeSteps.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Social proof */}
        <div className="relative z-10 mb-6 p-4 bg-white/50 rounded-xl">
          <p className="text-sm text-gray-600 text-center">
            🚀 Join <span className="font-semibold text-gray-900">10,000+</span> teams using Work AI
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-sm">
          <button className="text-gray-500 hover:text-gray-700 flex items-center gap-1.5 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </button>
          <button className="text-gray-500 hover:text-gray-700 transition-colors">Sign in</button>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col bg-white rounded-3xl lg:ml-4 mt-3 lg:mt-0">
        {/* Skip button */}
        <div className="flex justify-end p-4">
          <button
            onClick={onSkip}
            className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1.5 transition-colors"
          >
            Skip for now
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-lg">
            {/* Logo icon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mb-6"
            >
              <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center mb-10"
            >
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Welcome to Work AI!
              </h1>
              <p className="text-gray-500">Get up and running in 3 minutes</p>
            </motion.div>

            {/* Cards */}
            <div className="space-y-4 mb-10">
              {/* Individual */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -2 }}
                onClick={() => setSelected("individual")}
                className={`
                  p-5 rounded-2xl cursor-pointer transition-all duration-300
                  ${selected === "individual"
                    ? "bg-gray-50 ring-2 ring-gray-900"
                    : "bg-gray-50/50 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }
                `}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">As an individual</p>
                    <p className="text-sm text-gray-500 mt-0.5">Best for exploring solo</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${selected === "individual" ? "bg-emerald-500" : "border-2 border-gray-300"}`}>
                    {selected === "individual" && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                  </div>
                </div>
              </motion.div>

              {/* Team */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -2 }}
                onClick={() => setSelected("team")}
                className={`
                  p-5 rounded-2xl cursor-pointer transition-all duration-300
                  ${selected === "team"
                    ? "bg-gray-50 ring-2 ring-gray-900"
                    : "bg-gray-50/50 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }
                `}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
                    <Users className="w-6 h-6 text-violet-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">As a part of a team</p>
                    <p className="text-sm text-gray-500 mt-0.5">Collaborate with teammates</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${selected === "team" ? "bg-emerald-500" : "border-2 border-gray-300"}`}>
                    {selected === "team" && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                onClick={() => selected && onSelect(selected)}
                disabled={!selected}
                className={`
                  w-full h-12 rounded-xl font-medium text-base
                  transition-all duration-200
                  ${selected
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }
                `}
              >
                Finish up
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="p-8 flex justify-center">
          <ProgressDots total={5} current={4} />
        </div>
      </div>
    </div>
  );
}

// Mobile Progress Bar - shows on mobile instead of sidebar
function MobileProgressBar({ current, total }: { current: number; total: number }) {
  const progress = ((current + 1) / total) * 100;
  return (
    <div className="lg:hidden w-full px-4 pt-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Step {current + 1} of {total}</span>
        <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-emerald-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}

// Confetti Component
function Confetti() {
  const colors = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899'];
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2 + Math.random() * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-3 h-3"
          style={{
            left: `${piece.x}%`,
            backgroundColor: piece.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '0%',
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: '100vh',
            opacity: [1, 1, 0],
            rotate: piece.rotation + 720,
            x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

// Main Onboarding Flow
function OnboardingFlow({ userType, onBack, onSkip }: { userType: UserType; onBack: () => void; onSkip: () => void }) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({ userType: userType || "" });
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward
  const [isLoading, setIsLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const step = ONBOARDING_STEPS[currentStep];

  const handleSelect = useCallback((optionId: string) => {
    if (step.multiSelect) {
      const current = (answers[step.id] as string[]) || [];
      if (current.includes(optionId)) {
        setAnswers({ ...answers, [step.id]: current.filter((id) => id !== optionId) });
      } else {
        setAnswers({ ...answers, [step.id]: [...current, optionId] });
      }
    } else {
      setAnswers({ ...answers, [step.id]: optionId });
      // Auto-advance for single select after 500ms
      setTimeout(() => {
        if (currentStep < ONBOARDING_STEPS.length - 1) {
          setDirection(1);
          setCurrentStep(currentStep + 1);
        }
      }, 500);
    }
  }, [step, answers, currentStep]);

  const isSelected = (optionId: string) => {
    const answer = answers[step.id];
    if (Array.isArray(answer)) return answer.includes(optionId);
    return answer === optionId;
  };

  const canContinue = () => {
    const answer = answers[step.id];
    if (step.multiSelect) return Array.isArray(answer) && answer.length > 0;
    return !!answer;
  };

  const handleNext = async () => {
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    } else {
      // Final step - show loading and confetti
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setShowConfetti(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log("Onboarding complete:", answers);
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && canContinue()) {
        handleNext();
      } else if (e.key === 'Escape') {
        handleBack();
      } else if (e.key >= '1' && e.key <= '9') {
        const index = parseInt(e.key) - 1;
        if (index < step.options.length) {
          handleSelect(step.options[index].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canContinue, handleNext, handleBack, step.options, handleSelect]);

  // Get previous answer for "back to previous" display
  const getPreviousAnswer = (stepIndex: number) => {
    if (stepIndex <= 0) return null;
    const prevStep = ONBOARDING_STEPS[stepIndex - 1];
    const answer = answers[prevStep.id];
    if (!answer) return null;
    const option = prevStep.options.find(o => o.id === answer);
    return option ? { step: prevStep.title, answer: option.label } : null;
  };

  const previousAnswer = getPreviousAnswer(currentStep);

  // Slide animation variants
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-3 lg:p-4 flex flex-col lg:flex-row">
      {showConfetti && <Confetti />}
      
      {/* Mobile Progress Bar */}
      <MobileProgressBar current={currentStep} total={ONBOARDING_STEPS.length} />

      {/* Left Panel - Rounded Sidebar */}
      <div className="hidden lg:flex lg:w-[380px] bg-gray-50 relative flex-col p-8 rounded-3xl">
        <WatermarkLogo />
        
        <div className="relative z-10">
          <Logo />
        </div>

        <div className="flex-1 flex flex-col justify-center relative z-10 py-12">
          <div>
            {ONBOARDING_STEPS.map((s, index) => (
              <StepIndicator
                key={s.id}
                step={s}
                index={index}
                currentStep={currentStep}
                isLast={index === ONBOARDING_STEPS.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Social proof */}
        <div className="relative z-10 mb-6 p-4 bg-white/50 rounded-xl">
          <p className="text-sm text-gray-600 text-center">
            🚀 Join <span className="font-semibold text-gray-900">10,000+</span> teams using Work AI
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-sm">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </button>
          <button className="text-gray-500 hover:text-gray-700 transition-colors">Sign in</button>
        </div>
      </div>

      {/* Right Panel - Content */}
      <div className="flex-1 flex flex-col bg-white rounded-3xl lg:ml-4 mt-3 lg:mt-0">
        {/* Skip button */}
        <div className="flex justify-end p-4">
          <button
            onClick={onSkip}
            className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1.5 transition-colors"
          >
            Skip for now
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 md:p-8">
          <div className="w-full max-w-xl">
            {/* Previous answer indicator */}
            {previousAnswer && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center mb-4"
              >
                <button
                  onClick={handleBack}
                  className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-3 h-3" />
                  {previousAnswer.step}: <span className="text-gray-600">{previousAnswer.answer}</span>
                </button>
              </motion.div>
            )}

            {/* Logo icon */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="flex justify-center mb-6"
              >
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-white" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Question */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step.id + "-title"}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
                className="text-center mb-8"
              >
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {step.question}
                </h1>
                <p className="text-gray-500">{step.questionSubtitle}</p>
              </motion.div>
            </AnimatePresence>

            {/* Options */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step.id + "-options"}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
              >
                {step.options.map((option, index) => (
                  <SelectionCard
                    key={option.id}
                    option={option}
                    isSelected={isSelected(option.id)}
                    onClick={() => handleSelect(option.id)}
                    index={index}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Keyboard hint */}
            <div className="hidden md:flex justify-center mb-4">
              <p className="text-xs text-gray-400">
                Press <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 font-mono">1-{step.options.length}</kbd> to select, <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 font-mono">Enter</kbd> to continue
              </p>
            </div>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <Button
                variant="outline"
                onClick={handleBack}
                className="h-12 px-6 rounded-xl font-medium border-gray-200 hover:bg-gray-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>

              <Button
                onClick={handleNext}
                disabled={!canContinue() || isLoading}
                className={`
                  flex-1 h-12 rounded-xl font-medium text-base
                  transition-all duration-200
                  ${canContinue() && !isLoading
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }
                `}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Setting up...
                  </>
                ) : (
                  <>
                    {currentStep === ONBOARDING_STEPS.length - 1 ? "Complete setup" : "Continue"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="p-8 flex justify-center">
          <ProgressDots total={ONBOARDING_STEPS.length + 1} current={currentStep + 1} />
        </div>
      </div>
    </div>
  );
}

// Main Page
export default function OnboardingPage() {
  const router = useRouter();
  const [userType, setUserType] = useState<UserType>(null);

  const handleSkip = () => {
    // Skip onboarding and go directly to dashboard
    router.push("/dashboard");
  };

  if (!userType) {
    return (
      <div className="font-[family-name:var(--font-plus-jakarta)]">
        <UserTypeSelection onSelect={setUserType} onSkip={handleSkip} />
      </div>
    );
  }

  return (
    <div className="font-[family-name:var(--font-plus-jakarta)]">
      <OnboardingFlow userType={userType} onBack={() => setUserType(null)} onSkip={handleSkip} />
    </div>
  );
}
