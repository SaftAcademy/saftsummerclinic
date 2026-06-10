import { Trophy, Play } from 'lucide-react';

interface ImagePlaceholderProps {
  type?: 'photo' | 'video' | 'panoramic';
  label?: string;
  height?: string;
}

/**
 * Componente reutilizable para slots visuales de fotografías y vídeos
 * Diseñado para ser reemplazado fácilmente con imágenes reales
 */
export default function ImagePlaceholder({ 
  type = 'photo', 
  label = 'Fotografía',
  height = 'h-64 md:h-80'
}: ImagePlaceholderProps) {
  const getIcon = () => {
    if (type === 'video') return <Play className="w-12 h-12 text-primary/60" />;
    if (type === 'panoramic') return <Trophy className="w-20 h-20 text-primary/40" />;
    return <Trophy className="w-16 h-16 text-primary/40" />;
  };

  const getLabel = () => {
    if (type === 'video') return '🎥 ' + label;
    return '📸 ' + label;
  };

  const containerClass = type === 'panoramic' 
    ? 'h-96 md:h-[500px]' 
    : type === 'video'
    ? 'h-48 md:h-56'
    : height;

  return (
    <div className={`bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl ${containerClass} flex items-center justify-center border-2 border-dashed border-primary/20`}>
      <div className="text-center">
        {getIcon()}
        <p className={`text-${type === 'panoramic' ? 'lg' : 'sm'} text-muted-foreground mt-4`} style={{ fontFamily: "Inter, sans-serif" }}>
          {getLabel()}
        </p>
      </div>
    </div>
  );
}
