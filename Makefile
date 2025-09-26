.PHONY:			minify clean

all:			minify

minify:
	@echo "// EASYCAL by Joshua Lee Ockert <torstenvl@gmail.com>" > easycal.min.js
	@echo "// Released under the ISC license. SPDX-License-Identifier: ISC" >> easycal.min.js
	@bin/minify easycal.js >> easycal.min.js

clean:
	@rm -fr easycal.min.js .DS_Store Thumbs.db