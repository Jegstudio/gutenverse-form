/**
 * Task to building styles
 */

const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');
const gulp = require('gulp');
const mqpacker = require('css-mqpacker');
const path = require('path');
const postcss = require('gulp-postcss');
const concat = require('gulp-concat');
const sass = require('gulp-sass')(require('sass'));
const del = require('del');
const replace = require('gulp-string-replace');

const postCSSOptions = [
    autoprefixer(),
    mqpacker(), // Gabung media query jadi satu
    cssnano(), // Minify css
];

const sassOptions = {
    includePaths: [path.resolve(__dirname, './src/')],
};

module.exports = {
    postCSSOptions,
    sassOptions,
};

gulp.task('blocks', function () {
    return gulp
        .src([path.resolve(__dirname, './src/assets/blocks.scss')])
        .pipe(sass({ includePaths: ['node_modules'] }))
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(concat('blocks.css'))
        .pipe(postcss(postCSSOptions))
        .pipe(gulp.dest('gutenverse-form/assets/css/'));
});

gulp.task('form', function () {
    return gulp
        .src([path.resolve(__dirname, './src/assets/form.scss')])
        .pipe(sass({ includePaths: ['node_modules'] }))
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(concat('form.css'))
        .pipe(postcss(postCSSOptions))
        .pipe(gulp.dest('gutenverse-form/assets/css/'));
});

gulp.task('general-input', function () {
    return gulp
        .src([path.resolve(__dirname, './src/assets/general-input.scss')])
        .pipe(sass({ includePaths: ['node_modules'] }))
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(concat('general-input.css'))
        .pipe(postcss(postCSSOptions))
        .pipe(gulp.dest('gutenverse-form/assets/css/'));
});

const blocksDir = path.resolve(__dirname, './src/editor/blocks');
const blocksStyle = blocksDir + '/**/styles/style.scss';
const finalDest = path.join(__dirname, 'gutenverse-form/assets/css/frontend');

gulp.task('frontend-block-styles', function () {
    return gulp
        .src([blocksStyle])
        .pipe(sass({ includePaths: ['node_modules'] }))
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(postcss(postCSSOptions))
        .on('data', function (file) {
            const pathParts = file.relative.split(path.sep);
            const blockName = pathParts[0];

            file.path = path.join(file.base, blockName + '.css');
        })
        .pipe(gulp.dest(finalDest));
});

gulp.task('update-notice', function () {
    return gulp
        .src([path.resolve(__dirname, './src/assets/update-notice.scss')])
        .pipe(sass({ includePaths: ['node_modules'] }))
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(concat('update-notice.css'))
        .pipe(postcss(postCSSOptions))
        .pipe(gulp.dest('gutenverse-form/assets/css/'));
});

gulp.task('email-template', function () {
    return gulp
        .src([path.resolve(__dirname, './src/assets/email-template.scss')])
        .pipe(sass({ includePaths: ['node_modules'] }))
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(concat('email-template.css'))
        .pipe(postcss(postCSSOptions))
        .pipe(gulp.dest('gutenverse-form/assets/css/'));
});

gulp.task('integration', function () {
    return gulp
        .src([path.resolve(__dirname, './src/assets/integration.scss')])
        .pipe(sass({ includePaths: ['node_modules'] }))
        .pipe(sass(sassOptions).on('error', sass.logError))
        .pipe(concat('integration.css'))
        .pipe(postcss(postCSSOptions))
        .pipe(gulp.dest('gutenverse-form/assets/css/'));
});

gulp.task('build-process', gulp.parallel('blocks', 'form', 'frontend-block-styles', 'general-input', 'update-notice', 'email-template', 'integration'));

gulp.task('build', gulp.series('build-process'));

const watchProcess = (basePath = '.') => {
    gulp.watch([`${basePath}/src/**/*.scss`], gulp.parallel(['blocks', 'form', 'frontend-block-styles', 'general-input', 'update-notice', 'email-template', 'integration']));
};

gulp.task(
    'watch',
    gulp.series('build-process', function watch(done) {
        watchProcess();
        done();
    })
);

gulp.task('clean', function () {
    return del([
        './build/**',
        './release/**',
        './gutenverse-form/assets/js/**',
        './gutenverse-form/assets/css/**',
        './gutenverse-form/languages/**',
        './gutenverse-form/lib/dependencies/**'
    ], { force: true });
});

/**
 * Gulp package release
 */
gulp.task('copy-plugin-folder', function () {
    return gulp
        .src(['./gutenverse-form/**/*', '!./gutenverse-form/lib/framework/**'], { encoding: false })
        .pipe(gulp.dest('./release/gutenverse-form/'));
});

gulp.task('copy-framework', function () {
    return gulp
        .src('./gutenverse-core/framework/**/*', { encoding: false })
        .pipe(gulp.dest('./release/gutenverse-form/lib/framework/'));
});

gulp.task('replace-text-domain', function () {
    return gulp
        .src(['./release/gutenverse-form/lib/framework/**/*.js', './release/gutenverse-form/lib/framework/**/*.php', './release/gutenverse-form/lib/framework/**/block.json', './release/gutenverse-form/assets/js/**/*.js'], { base: './release/gutenverse-form' })
        .pipe(replace('--gctd--', 'gutenverse-form', { logs: { enabled: false } }))
        .pipe(gulp.dest('./release/gutenverse-form/'));
});

gulp.task('release', gulp.series(
    'copy-plugin-folder',
    'copy-framework',
    'replace-text-domain'
));

async function getZip() {
    const zip = await import('gulp-zip');
    return zip.default;
};

gulp.task('zip', async function () {
    const zip = await getZip();

    return gulp
        .src('./release/gutenverse-form/**', { base: './release', encoding: false })
        .pipe(zip('gutenverse-form.zip'))
        .pipe(gulp.dest('./release'));
});

module.exports.watchProcess = watchProcess;