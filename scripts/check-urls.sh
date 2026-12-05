#!/usr/bin/env bash
# A help address never changes: the app, emails and other people's notes link to them.
# urls.txt lists every address this site has published. This fails when one has no page
# (rename a page and it needs `aliases: [/old/address/]`), and when a page isn't listed
# yet (add its line: from then on the address is kept).
#
#   scripts/check-urls.sh   # after a build; part of mise run check
set -euo pipefail

built=$(cd public && find . -name index.html | sed -e 's|^\.||' -e 's|index\.html$||' | sort)
listed=$(grep -v '^#' urls.txt | sort)

gone=$(comm -13 <(echo "$built") <(echo "$listed"))
new=$(comm -23 <(echo "$built") <(echo "$listed"))

if [[ -n $gone ]]; then
  echo "These addresses are in urls.txt and no longer have a page. Give the page that replaced each an alias:" >&2
  echo "$gone" >&2
fi
if [[ -n $new ]]; then
  echo "These pages aren't in urls.txt. Add them, and from then on their addresses are kept:" >&2
  echo "$new" >&2
fi
[[ -z $gone && -z $new ]]
echo "Addresses kept: $(echo "$listed" | wc -l | tr -d ' ')"
