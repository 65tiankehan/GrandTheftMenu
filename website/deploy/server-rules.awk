# First file is the live Apache configuration. The second is the site's template.
NR == FNR {
    sub(/\r$/, "")
    if ($1 == "SetEnvIf" && $2 == "Request_URI" && $NF == "GTM_OWN_POLICY")
        policies = policies $0 ORS
    # Older deployments put local redirects directly after the download guard.
    if ($0 == "# Server-local redirects") {
        redirects = ""
        in_local = 1
    } else if (in_local) {
        redirects = redirects $0 ORS
    } else if ($0 == "RewriteRule ^downloads(?:/|$) - [F,NC]") {
        in_local = 1
    }
    next
}
{ print }
/^  # Server-local policy exceptions$/ { printf "%s", policies; policy_slot++ }
/^# Server-local redirects$/ { printf "%s", redirects; redirect_slot++ }
END {
    if (!in_local || policy_slot != 1 || redirect_slot != 1) {
        print "Unexpected .htaccess structure, nothing uploaded" > "/dev/stderr"
        exit 1
    }
}
