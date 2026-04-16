import { Link } from 'react-router';
import { MapPin, Calendar, MessageCircle, QrCode } from 'lucide-react';
import TiltedCard from './TiltedCard';
import { motion } from 'motion/react';

export interface ItemCardData {
  id: string;
  name: string;
  description: string;
  location: string;
  date: string;
  image: string;
  status: 'lost' | 'found';
  postedBy?: string;
}

interface ItemCardProps {
  item: ItemCardData;
  index?: number;
}

export function ItemCard({ item, index = 0 }: ItemCardProps) {
  const statusColor = item.status === 'lost' 
    ? 'bg-[#f472b6]/20 text-[#f472b6] border-[#f472b6]/30' 
    : 'bg-[#38bdf8]/20 text-[#38bdf8] border-[#38bdf8]/30';

  const statusLabel = item.status === 'lost' ? '🔍 LOST' : '📦 FOUND';
  const statusGradient = item.status === 'lost' 
    ? 'from-[#f472b6] to-[#c084fc]'
    : 'from-[#38bdf8] to-[#c084fc]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <div className="relative h-full rounded-2xl overflow-hidden backdrop-blur-md border border-[#9d4edd]/20 bg-black/40 hover:border-[#9d4edd]/60 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#9d4edd]/30">
        
        {/* Image Section with TiltedCard */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#9d4edd]/10 to-[#f472b6]/10">
          {/* Glow Effect on Hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#9d4edd] via-[#f472b6] to-[#38bdf8] opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl" />

          <TiltedCard
            imageSrc={item.image || 'https://images.unsplash.com/photo-1552058544-f006b1b7920d?w=400&h=400&fit=crop'}
            altText={item.name}
            captionText={item.name}
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="256px"
            imageWidth="100%"
            scaleOnHover={1.08}
            rotateAmplitude={8}
            showMobileWarning={false}
            showTooltip={true}
            displayOverlayContent={false}
          />
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 right-3 z-10">
          <div className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColor} backdrop-blur-md`}>
            {statusLabel}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 space-y-4">
          {/* Title */}
          <div>
            <h3 className="text-lg font-bold text-white truncate group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all duration-300" 
                style={{
                  backgroundImage: 'linear-gradient(to right, #9d4edd, #f472b6)',
                }}
            >
              {item.name}
            </h3>
            <p className="text-sm text-gray-400 line-clamp-2 mt-1">
              {item.description}
            </p>
          </div>

          {/* Info Section */}
          <div className="space-y-2">
            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <MapPin size={16} className="text-[#9d4edd] flex-shrink-0" />
              <span className="truncate">{item.location}</span>
            </div>

            {/* Date */}
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Calendar size={16} className="text-[#f472b6] flex-shrink-0" />
              <span>{item.date}</span>
            </div>

            {/* Posted By */}
            {item.postedBy && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="text-xs">Posted by</span>
                <span className="text-[#e4c1f9]">{item.postedBy}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4 border-t border-[#9d4edd]/20">
            <Link
              to={`/item/${item.id}`}
              className="flex-1 px-3 py-2 rounded-lg bg-gradient-to-r from-[#9d4edd] to-[#f472b6] text-white text-sm font-medium hover:shadow-lg hover:shadow-[#9d4edd]/40 transition-all hover:scale-105 transform flex items-center justify-center gap-1"
            >
              <QrCode size={14} />
              View Details
            </Link>
            <button className="flex-1 px-3 py-2 rounded-lg border-2 border-[#9d4edd] text-[#e4c1f9] text-sm font-medium hover:bg-[#9d4edd]/10 transition-all hover:shadow-lg hover:shadow-[#9d4edd]/30 flex items-center justify-center gap-1">
              <MessageCircle size={14} />
              Message
            </button>
          </div>
        </div>

        {/* Gradient Border Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#9d4edd] to-[#f472b6] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
      </div>
    </motion.div>
  );
}
