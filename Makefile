.PHONY: api smoke load stress soak lint jmeter

api:
	node api/server.mjs

smoke:
	k6 run scripts/smoke.js

load:
	k6 run scripts/load.js

stress:
	k6 run scripts/stress.js

soak:
	k6 run scripts/soak.js

lint:
	npm run lint

jmeter:
	jmeter -n -t jmeter/bookstore-plan.jmx -Jhost=localhost -Jport=3000 -l results.jtl
