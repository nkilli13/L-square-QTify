import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import LeftNavigationButton from './LeftNavigationButton';
import RightNavigationButton from './RightNavigationButton';
import 'swiper/css';
import './Carousel.css';

const breakpoints = {
  480: { slidesPerView: 3 },
  700: { slidesPerView: 4 },
  920: { slidesPerView: 5 },
  1160: { slidesPerView: 6 },
};

function Carousel({ ariaLabel, items, itemLabel = 'items', renderItem }) {
  const [swiper, setSwiper] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  function updateEdges(instance) {
  setIsBeginning((previous) =>
    previous === instance.isBeginning
      ? previous
      : instance.isBeginning,
  );

  setIsEnd((previous) =>
    previous === instance.isEnd
      ? previous
      : instance.isEnd,
  );
}

  return (
    <div aria-label={ariaLabel} className="carousel" role="region">
      <Swiper
        breakpoints={breakpoints}
        onBreakpoint={updateEdges}
        onResize={updateEdges}
        onSlidesLengthChange={updateEdges}
        onSlideChange={updateEdges}
        onUpdate={updateEdges}
        onSwiper={(instance) => {
          setSwiper(instance);
          updateEdges(instance);
        }}
        slidesPerView={2}
        spaceBetween={16}
      >
        {items.map((item, index) => (
          <SwiperSlide key={item.id || item.title || index}>
            {renderItem(item)}
          </SwiperSlide>
        ))}
      </Swiper>
      {swiper && !isBeginning && (
        <LeftNavigationButton itemLabel={itemLabel} onClick={() => swiper.slidePrev()} />
      )}
      {swiper && !isEnd && (
        <RightNavigationButton itemLabel={itemLabel} onClick={() => swiper.slideNext()} />
      )}
    </div>
  );
}

export default Carousel;
