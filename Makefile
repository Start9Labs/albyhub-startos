ARCHES := x86 arm
TS_CHECK := npx tsc --noEmit && node --test test/*.test.mjs
# overrides to s9pk.mk must precede the include statement
include node_modules/@start9labs/start-sdk/s9pk.mk

javascript/index.js: $(wildcard test/*.test.mjs)
