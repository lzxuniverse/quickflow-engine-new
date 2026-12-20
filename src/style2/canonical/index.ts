export {CanonicalHeadline} from './CanonicalHeadline';
export type {CanonicalHeadlineProps,CanonicalHeadlineAnimation} from './CanonicalHeadline';
export {canonicalGlyphs,CANONICAL_REFERENCE_CHARACTERS,normalizeCanonicalText} from './glyphs';
export {canonicalHeadlineStyle} from './tokens';
export {layoutCanonicalHeadline,measureCanonicalLine,canonicalGlyphCoverage} from './layout';
export type {CanonicalLayoutOptions,CanonicalAlign} from './layout';
export type {CanonicalGlyph} from './glyphs';

export {CanonicalTypography} from './CanonicalTypography';
export type {CanonicalTypographyProps} from './CanonicalTypography';
export {TOKENS as canonicalTypographyTokens,SUPPORTED as canonicalSupportedGlyphs,renderTypographySvg,typographyDataUri} from './typography.mjs';
export type {Treatment} from './typography.mjs';

export {canonicalDisplayFont} from './tokens';
