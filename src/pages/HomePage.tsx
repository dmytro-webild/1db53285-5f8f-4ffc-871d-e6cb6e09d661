import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="ribbon"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="SIRIUS STAR GROUP"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="01 / ИНТРО"
          title="Холдинг полного цикла: события, медиа и технологии"
          description="С 2007 года организуем мероприятия, рекламу и продакшн в Казахстане от идеи до результата."
          primaryButton={{
            text: "Обсудить проект",
            href: "https://wa.me/77780077788"
          }}
          secondaryButton={{
            text: "Смотреть проекты",
            href: "#gallery"
          }}
          scrollLabel="Прокрутите вниз"
          introDelay={1.7}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoGrow" data-webild-section-id="MetricsPhotoGrow-1" data-section="metrics" className="relative z-[45]">
        <MetricsPhotoGrow
          tag="02 / NUMBERS"
          title="РЕЗУЛЬТАТЫ В ЦИФРАХ"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NchH6Tsj2pyWyDF08xmS1ao0yu/uploaded-1797594521572-w58gh6rw.png"
          imageAlt="РЕЗУЛЬТАТЫ В ЦИФРАХ"
          items={[
            {
              value: 2007,
              prefix: "С ",
              label: "года на рынке"
            },
            {
              value: 1000,
              suffix: "+",
              label: "проведенных событий"
            },
            {
              value: 300,
              suffix: "+",
              label: "услуг холдинга"
            },
            {
              value: 8,
              suffix: "+",
              label: "лет LED-рекламы"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Направления"
          items={[
            {
              title: "SIRIUS EVENT",
              description: "Организация масштабных мероприятий и корпоративных событий полного цикла.",
              button: {
                text: "Подробнее",
                href: "#contact"
              }
            },
            {
              title: "SIRIUS MEDIA",
              description: "Комплексные рекламные кампании и системное медиа-сопровождение брендов.",
              button: {
                text: "Подробнее",
                href: "#contact"
              }
            },
            {
              title: "PRODUCTION",
              description: "Создание рекламных видеороликов и профессиональный видеопродакшн.",
              button: {
                text: "Подробнее",
                href: "#contact"
              }
            },
            {
              title: "AI SOLUTIONS",
              description: "Интеграция искусственного интеллекта в маркетинг и бизнес-процессы.",
              button: {
                text: "Подробнее",
                href: "#contact"
              }
            },
            {
              title: "SIRIUS LED",
              description: "Аренда, монтаж и размещение наружной рекламы на LED-экранах в Алматы.",
              button: {
                text: "Подробнее",
                href: "#contact"
              }
            },
            {
              title: "CONSULTING",
              description: "Стратегический консалтинг и экспертное сопровождение ивент-проектов.",
              button: {
                text: "Подробнее",
                href: "#contact"
              }
            }
          ]}
          description="Полный цикл от разработки стратегии до технической реализации."
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / HOLDING"
          title="ПОЛНЫЙ ЦИКЛ СОБЫТИЙ, МЕДИА И ТЕХНОЛОГИЙ С 2007 ГОДА"
          description="Реализуем проекты под ключ: от работы с международными артистами до наружной рекламы и видеопроизводства в Алматы."
          button={{
            text: "Обсудить проект",
            href: "#contact"
          }}
          visionTag="02 / VISION"
          items={[
            {
              title: "EVENTS"
            },
            {
              title: "MEDIA"
            },
            {
              title: "PRODUCTION"
            },
            {
              title: "SERVICES"
            }
          ]}
          line="✦ Качество и экспертность холдинга."
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="НАША ДЕЯТЕЛЬНОСТЬ"
          title="Мы организаторы проектов"
          items={[
            {
              title: "Концерты",
              category: "Ивенты & Фестивали",
              description: "Организация концертов и фестивалей",
              imageSrc: "https://img.b2bpic.net/free-photo/colorful-blurred-optical-fiber-lights_23-2148241292.jpg",
              imageAlt: "Colorful blurred optical fiber lights"
            },
            {
              title: "Мероприятия",
              category: "Корпоратив & Спорт",
              description: "Организация корпоративных и спортивных мероприятий",
              imageSrc: "https://img.b2bpic.net/free-photo/sitting-musician-playing-piano_23-2148673656.jpg",
              imageAlt: "Sitting musician playing piano"
            },
            {
              title: "Букинг",
              category: "Зарубежные артисты",
              description: "Букинг зарубежных артистов",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-people-playing-music-stage_23-2149247157.jpg",
              imageAlt: "Close up people playing music on stage"
            },
            {
              title: "LED экраны",
              category: "Медиафасады",
              description: "Установка медиафасадов и ЛЕД экранов",
              imageSrc: "https://img.b2bpic.net/free-photo/illuminated-cityscape-shanghai_1359-799.jpg",
              imageAlt: "illuminated cityscape in Shanghai"
            },
            {
              title: "DOOH реклама",
              category: "Цифровая реклама",
              description: "Оператор цифровой наружной рекламы",
              imageSrc: "https://img.b2bpic.net/free-photo/long-exposure-road_1137-160.jpg",
              imageAlt: "Long exposure to the road"
            },
            {
              title: "Продакшн",
              category: "Ролики & Фильмы",
              description: "Продакшн коммерческих роликов и художественных фильмов",
              imageSrc: "https://img.b2bpic.net/free-photo/young-content-creator-man-filming-with-camera-slider-professional-rig_1268-17401.jpg",
              imageAlt: "Young content creator man filming with camera on slider, professional rig"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="ГОТОВЫ ОБСУДИТЬ ПРОЕКТ?"
          fields={[
            {
              name: "name",
              label: "Ваше имя",
              placeholder: "Иван Смирнов",
              required: true
            },
            {
              name: "phone",
              label: "Телефон",
              type: "tel",
              placeholder: "+7 778 007 77 88",
              required: true
            },
            {
              name: "email",
              label: "Email",
              type: "email",
              placeholder: "ben@sirius-star.kz",
              required: false
            },
            {
              name: "message",
              label: "Детали задачи",
              type: "textarea",
              placeholder: "Опишите формат и цели вашего проекта",
              required: true
            }
          ]}
          servicesLabel="Направление"
          services={[
            "EVENT",
            "MEDIA",
            "PRODUCTION",
            "AI",
            "LED",
            "CONSULTING"
          ]}
          button={{
            text: "ОТПРАВИТЬ ЗАЯВКУ"
          }}
          successText="Заявка успешно отправлена! Скоро свяжемся с вами."
          sendingText="Отправка..."
          errorText="Не удалось отправить. Попробуйте еще раз."
        />
      </div>
    </>
  );
}
