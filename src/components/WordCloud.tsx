import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface WordCloudProps {
  phrases: { text: string; value: number }[];
}

export default function WordCloud({ phrases }: WordCloudProps) {
  if (phrases.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-slate-600 italic font-mono text-xs uppercase tracking-widest">
        No negative vectors identified
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4 justify-center items-center py-6 px-4 min-h-[200px]">
      {phrases.map((phrase, idx) => {
        // Calculate font size based on value (1-10)
        const fontSize = 1 + (phrase.value / 10) * 1.8;
        const opacity = 0.6 + (phrase.value / 10) * 0.4;

        return (
          <motion.span
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className={cn(
              "px-3 py-1 font-bold transition-all cursor-default uppercase tracking-tight",
              phrase.value > 7 ? "text-rose-500" : phrase.value > 4 ? "text-rose-600/80" : "text-slate-500"
            )}
            style={{ 
              fontSize: `${fontSize}rem`,
              opacity: opacity,
              filter: phrase.value > 7 ? 'drop-shadow(0 0 12px rgba(244,63,94,0.4))' : 'none'
            }}
          >
            {phrase.text}
          </motion.span>
        );
      })}
    </div>
  );
}
