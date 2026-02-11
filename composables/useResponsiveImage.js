/**
 * Composable для работы с адаптивными изображениями
 * Автоматически выбирает оптимальный размер изображения в зависимости от устройства
 */

export const useResponsiveImage = () => {
    /**
     * Получить URL изображения в зависимости от размера экрана
     * @param {Object} imageSources - объект с путями к изображениям разных размеров
     * @param {string} imageSources.mobile - путь к мобильной версии (< 768px)
     * @param {string} imageSources.tablet - путь к планшетной версии (768px - 1024px)
     * @param {string} imageSources.desktop - путь к десктопной версии (> 1024px)
     * @returns {string} - URL выбранного изображения
     */
    const getResponsiveImageUrl = (imageSources) => {
        if (process.client) {
            const width = window.innerWidth;

            if (width < 768 && imageSources.mobile) {
                return imageSources.mobile;
            } else if (width < 1024 && imageSources.tablet) {
                return imageSources.tablet;
            } else if (imageSources.desktop) {
                return imageSources.desktop;
            }
        }

        // Fallback на desktop версию для SSR
        return imageSources.desktop || imageSources.tablet || imageSources.mobile;
    };

    /**
     * Создать srcset для изображения
     * @param {Object} imageSources - объект с путями к изображениям
     * @returns {string} - строка srcset
     */
    const createSrcSet = (imageSources) => {
        const srcset = [];

        if (imageSources.mobile) {
            srcset.push(`${imageSources.mobile} 480w`);
        }
        if (imageSources.tablet) {
            srcset.push(`${imageSources.tablet} 768w`);
        }
        if (imageSources.desktop) {
            srcset.push(`${imageSources.desktop} 1920w`);
        }

        return srcset.join(', ');
    };

    /**
     * Создать sizes атрибут для изображения
     * @returns {string} - строка sizes
     */
    const createSizes = () => {
        return '(max-width: 768px) 480px, (max-width: 1024px) 768px, 1920px';
    };

    return {
        getResponsiveImageUrl,
        createSrcSet,
        createSizes,
    };
};
