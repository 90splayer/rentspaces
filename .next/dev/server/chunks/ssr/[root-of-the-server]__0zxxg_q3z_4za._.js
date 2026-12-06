module.exports=[(()=>{"use strict";return["[project]/src/app/apple-icon.png.mjs { IMAGE => \"[project]/src/app/apple-icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/apple-icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 180,
    height: 180
};
}),"[project]/src/app/icon.png.mjs { IMAGE => \"[project]/src/app/icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 512,
    height: 512
};
}),"[project]/src/app/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>Home,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SearchForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SearchForm.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SpaceCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SpaceCard.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/marketplace/service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/marketplace/params.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/env.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
const dynamic = "force-dynamic";
const EMPTY = {
    total: 0,
    cities: [],
    types: [],
    priceMinMinor: null,
    priceMaxMinor: null
};
async function Home() {
    let facets = EMPTY;
    let latest = null;
    try {
        [facets, latest] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFacets"])(),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["searchSpaces"])({
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseSearch"])({}),
                page: 1
            })
        ]);
    } catch (e) {
        console.error("[home] marketplace unavailable", e instanceof Error ? e.message : e);
    }
    const spacity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSiteEnv"])().SPACITY_URL;
    const types = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SPACE_TYPES"].filter((t)=>facets.types.some((x)=>x.type === t.value));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-brand-800 text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-semibold uppercase tracking-widest text-accent-400",
                            children: "Lagos · by the hour"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "mt-3 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl",
                            children: [
                                "Find the right space. ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-accent-400",
                                    children: "Book by the hour."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 28,
                                    columnNumber: 124
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-5 max-w-xl text-lg text-brand-100",
                            children: "Meeting rooms, boardrooms, event halls, studios and desks from real venues, with live availability and prices up front."
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 29,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SearchForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SearchForm"], {
                                facets: facets,
                                values: {},
                                variant: "hero"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 30,
                                columnNumber: 33
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        types.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "mt-5 flex flex-wrap gap-2",
                            "aria-label": "Popular types",
                            children: types.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/spaces?type=${t.value}`,
                                        className: "inline-block rounded-full border border-brand-500 px-3.5 py-1.5 text-sm text-brand-100 hover:border-accent-400 hover:text-white",
                                        children: t.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 34,
                                        columnNumber: 35
                                    }, this)
                                }, t.value, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 34,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 32,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mx-auto max-w-6xl px-4 py-12 sm:px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-end justify-between gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-bold text-brand-800",
                                children: latest && latest.rows.length ? "Newly listed" : "Spaces"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            latest && latest.total > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: "/spaces",
                                className: "text-sm font-semibold text-accent-700 hover:underline",
                                children: [
                                    "See all ",
                                    latest.total,
                                    " →"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 44,
                                columnNumber: 42
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    latest && latest.rows.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
                        children: latest.rows.slice(0, 6).map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "contents",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SpaceCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SpaceCardView"], {
                                    s: s,
                                    priority: i < 3
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 48,
                                    columnNumber: 88
                                }, this)
                            }, s.id, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 48,
                                columnNumber: 52
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 47,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 rounded-2xl border border-dashed border-brand-200 bg-white p-8 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg font-semibold text-brand-800",
                                children: "The first venues are being approved right now."
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mx-auto mt-2 max-w-md text-sm text-muted",
                                children: "Own a space in Lagos? List it on RentSpaces and start getting booking requests."
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 53,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `${spacity}/register`,
                                className: "mt-5 inline-block rounded-lg bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700",
                                children: "List your space"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "how",
                className: "bg-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-2xl font-bold text-brand-800",
                            children: "How it works"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                            className: "mt-8 grid gap-6 sm:grid-cols-3",
                            children: [
                                [
                                    "1",
                                    "Search",
                                    "Filter by place, type, size and price. Every space shows what is included and what it costs per hour."
                                ],
                                [
                                    "2",
                                    "Pick a time",
                                    "See the hours that are really free, straight from the venue's own calendar. No back-and-forth to find out."
                                ],
                                [
                                    "3",
                                    "Request and pay the venue",
                                    "Send your request; the venue confirms and you settle with them directly."
                                ]
                            ].map(([n, t, d])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "rounded-2xl border border-line bg-surface p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "grid h-9 w-9 place-items-center rounded-full bg-accent-500 text-sm font-bold text-white",
                                            children: n
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 69,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "mt-4 text-lg font-semibold text-brand-800",
                                            children: t
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 70,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-sm text-muted",
                                            children: d
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 71,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, n, true, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 68,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-start justify-between gap-5 rounded-3xl bg-brand-800 p-8 text-white sm:flex-row sm:items-center sm:p-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-bold",
                                    children: "Own a space? Fill your quiet hours."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 max-w-xl text-brand-100",
                                    children: "Manage bookings, availability and payments in Spacity, then list on RentSpaces when you are ready. We review every listing before it goes live."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `${spacity}/register`,
                            className: "shrink-0 rounded-lg bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600",
                            children: "Get started"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 79,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/src/components/SearchForm.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchForm",
    ()=>SearchForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
;
;
const field = "mt-1 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent-500";
const label = "block text-xs font-semibold uppercase tracking-wide text-brand-500";
function SearchForm({ facets, values, variant, idp = variant }) {
    const hero = variant === "hero";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        action: "/spaces",
        method: "get",
        role: "search",
        "aria-label": "Search spaces",
        className: hero ? "grid gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-brand-900/10 sm:grid-cols-2 lg:grid-cols-[2fr_1.2fr_1.2fr_auto] lg:items-end" : "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: `${idp}-q`,
                        className: label,
                        children: "What are you looking for?"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: `${idp}-q`,
                        name: "q",
                        defaultValue: values.q ?? "",
                        maxLength: 80,
                        placeholder: "Boardroom, projector, Yaba…",
                        className: field
                    }, void 0, false, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SearchForm.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: `${idp}-city`,
                        className: label,
                        children: "Where"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        id: `${idp}-city`,
                        name: "city",
                        defaultValue: values.city ?? "",
                        className: field,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Anywhere"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 20,
                                columnNumber: 11
                            }, this),
                            facets.cities.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: c.city,
                                    children: [
                                        c.city,
                                        " (",
                                        c.count,
                                        ")"
                                    ]
                                }, c.city, true, {
                                    fileName: "[project]/src/components/SearchForm.tsx",
                                    lineNumber: 21,
                                    columnNumber: 37
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SearchForm.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: `${idp}-type`,
                        className: label,
                        children: "Type of space"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        id: `${idp}-type`,
                        name: "type",
                        defaultValue: values.type ?? "",
                        className: field,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Any type"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SPACE_TYPES"].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: t.value,
                                    children: t.label
                                }, t.value, false, {
                                    fileName: "[project]/src/components/SearchForm.tsx",
                                    lineNumber: 28,
                                    columnNumber: 35
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SearchForm.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            !hero && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: `${idp}-capacity`,
                                className: label,
                                children: "People (at least)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 34,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: `${idp}-capacity`,
                                name: "capacity",
                                type: "number",
                                min: 1,
                                max: 5000,
                                inputMode: "numeric",
                                defaultValue: values.capacity ?? "",
                                placeholder: "e.g. 10",
                                className: field
                            }, void 0, false, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 35,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: `${idp}-max`,
                                className: label,
                                children: "Max price per hour (₦)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 38,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: `${idp}-max`,
                                name: "max",
                                type: "number",
                                min: 1,
                                inputMode: "numeric",
                                defaultValue: values.maxPriceNaira ?? "",
                                placeholder: "e.g. 50000",
                                className: field
                            }, void 0, false, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 39,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: `${idp}-sort`,
                                className: label,
                                children: "Sort by"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 42,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: `${idp}-sort`,
                                name: "sort",
                                defaultValue: values.sort ?? "newest",
                                className: field,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "newest",
                                        children: "Newest"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SearchForm.tsx",
                                        lineNumber: 44,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "price_asc",
                                        children: "Price: low to high"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SearchForm.tsx",
                                        lineNumber: 45,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "price_desc",
                                        children: "Price: high to low"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SearchForm.tsx",
                                        lineNumber: 46,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "capacity_desc",
                                        children: "Biggest first"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SearchForm.tsx",
                                        lineNumber: 47,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SearchForm.tsx",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SearchForm.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SearchForm.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                className: "rounded-lg bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-700 focus-visible:outline-offset-4",
                children: "Search"
            }, void 0, false, {
                fileName: "[project]/src/components/SearchForm.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SearchForm.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/SpaceCard.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SpaceCardView",
    ()=>SpaceCardView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
;
;
;
function SpaceCardView({ s, priority = false }) {
    const place = [
        s.city,
        s.state && s.state !== s.city ? s.state : null
    ].filter(Boolean).join(", ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-900/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-[16/11] bg-brand-100",
                children: [
                    s.images[0] ? // eslint-disable-next-line @next/next/no-img-element -- Cloudinary already serves a right-sized, optimised image
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: s.images[0],
                        alt: "",
                        loading: priority ? "eager" : "lazy",
                        className: "h-full w-full object-cover"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 12,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid h-full place-items-center text-sm text-muted",
                        children: "No photo"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 14,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand-700",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["typeLabel"])(s.spaceType)
                    }, void 0, false, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SpaceCard.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-1 flex-col p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-base font-semibold text-brand-800",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: `/spaces/${s.id}`,
                            className: "after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl",
                            children: s.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/SpaceCard.tsx",
                            lineNumber: 20,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-sm text-muted",
                        children: [
                            s.businessName,
                            place ? ` · ${place}` : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    s.shortDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 line-clamp-2 text-sm text-brand-600",
                        children: s.shortDescription
                    }, void 0, false, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 23,
                        columnNumber: 32
                    }, this),
                    s.amenities.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 line-clamp-1 text-xs text-muted",
                        children: s.amenities.join(" · ")
                    }, void 0, false, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 24,
                        columnNumber: 36
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-auto flex items-end justify-between pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-muted",
                                children: [
                                    "Up to ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-semibold text-brand-700",
                                        children: s.capacity
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SpaceCard.tsx",
                                        lineNumber: 26,
                                        columnNumber: 51
                                    }, this),
                                    " people"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SpaceCard.tsx",
                                lineNumber: 26,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-right",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-lg font-bold text-brand-800",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["naira"])(s.hourlyPriceMinor)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SpaceCard.tsx",
                                        lineNumber: 27,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-muted",
                                        children: " /hour"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SpaceCard.tsx",
                                        lineNumber: 27,
                                        columnNumber: 122
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SpaceCard.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SpaceCard.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SpaceCard.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SpaceCard.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),"[project]/src/lib/availability/engine.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SUBTRACTIVE_TYPES",
    ()=>SUBTRACTIVE_TYPES,
    "baseWindowsForDate",
    ()=>baseWindowsForDate,
    "bookableStarts",
    ()=>bookableStarts,
    "checkInterval",
    ()=>checkInterval,
    "describeDays",
    ()=>describeDays,
    "isSubtractive",
    ()=>isSubtractive,
    "openWindowsForDate",
    ()=>openWindowsForDate
]);
/**
 * The authoritative availability engine. PURE: no database, no clock, no framework.
 * Every booking channel (staff screens now, the marketplace later) and the booking transaction itself must go through
 * `checkInterval`, so "is this bookable?" has exactly one definition.
 *
 * PRECEDENCE (explicit, per PRD 5.4-B). For each LOCAL calendar date of the business:
 *   1. Base hours = the date's "special hours" windows if any exist for that date; otherwise the weekly rules for its weekday.
 *   2. Subtract every closure/block exception (closed, blocked, maintenance, private_event). These always win, even over special hours.
 *   3. Subtract time occupied by other bookings, INCLUDING their setup/cleanup buffers (see below).
 *
 * BUFFERS (PRD 5.4-C): an occupancy blocks [start - setup, end + cleanup). A new booking blocks the same way using the space's
 * current buffers. Two bookings conflict when those ranges overlap, so the gap needed = first.cleanup + second.setup.
 * Buffers may extend outside opening hours (staff can set up before opening); the booking itself must sit inside open hours.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/time/zone.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/availability/intervals.ts [app-rsc] (ecmascript)");
;
;
const SUBTRACTIVE_TYPES = [
    "closed",
    "blocked",
    "maintenance",
    "private_event"
];
const isSubtractive = (t)=>SUBTRACTIVE_TYPES.includes(t);
const MIN = 60_000;
// ───────────────────────── schedule resolution ─────────────────────────
function weeklyWindows(ymd, s) {
    const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ymdToString"])(ymd);
    const wd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isoWeekday"])(ymd);
    return s.rules.filter((r)=>r.weekday === wd && (!r.effectiveFrom || key >= r.effectiveFrom) && (!r.effectiveUntil || key <= r.effectiveUntil)).map((r)=>({
            start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["zonedToUtc"])(ymd, r.startMinute, s.tz),
            end: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["zonedToUtc"])(ymd, r.endMinute, s.tz)
        }));
}
function baseWindowsForDate(ymd, s) {
    const dayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfLocalDay"])(ymd, s.tz);
    const dayEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfNextLocalDay"])(ymd, s.tz);
    const special = s.exceptions.filter((e)=>e.type === "special_hours" && e.start >= dayStart && e.start < dayEnd);
    if (special.length) return {
        windows: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clip"])(special, {
            start: dayStart,
            end: dayEnd
        }),
        source: "special_hours"
    };
    return {
        windows: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalize"])(weeklyWindows(ymd, s)),
        source: "weekly"
    };
}
const blockers = (s)=>s.exceptions.filter((e)=>isSubtractive(e.type));
function openWindowsForDate(ymd, s) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["subtract"])(baseWindowsForDate(ymd, s).windows, blockers(s));
}
function describeDays(from, toExclusive, s) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["daysBetween"])(from, toExclusive).map((ymd)=>{
        const dayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfLocalDay"])(ymd, s.tz);
        const dayEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfNextLocalDay"])(ymd, s.tz);
        const { windows, source } = baseWindowsForDate(ymd, s);
        const events = s.exceptions.filter((e)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["overlaps"])(e, {
                start: dayStart,
                end: dayEnd
            })).map((e)=>({
                ...e,
                clippedStart: Math.max(e.start, dayStart),
                clippedEnd: Math.min(e.end, dayEnd)
            })).sort((a, b)=>a.clippedStart - b.clippedStart);
        return {
            ymd,
            source,
            dayStart,
            dayEnd,
            base: windows,
            open: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["subtract"])(windows, blockers(s)),
            events
        };
    });
}
/** Hours and closures covering [from, to) once, so many candidate slots can be tested cheaply. */ function buildContext(s, from, to) {
    const first = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ymdFromUtc"])(from, s.tz);
    const last = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ymdFromUtc"])(Math.max(from, to - 1), s.tz);
    const base = [];
    // include the neighbouring days so windows that touch midnight merge across it (overnight bookings)
    for (const ymd of (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["daysBetween"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addDays"])(first, -1), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addDays"])(last, 2)))base.push(...baseWindowsForDate(ymd, s).windows);
    return {
        base: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalize"])(base),
        blocks: blockers(s)
    };
}
function evaluate(ctx, space, schedule, occupancies, start, end, now, allowPast) {
    const reasons = [];
    if (space.operationalStatus !== "active") reasons.push({
        code: "SPACE_NOT_ACTIVE",
        detail: space.operationalStatus
    });
    if (!(end > start)) return {
        bookable: false,
        reasons: [
            ...reasons,
            {
                code: "INVALID_RANGE"
            }
        ]
    };
    const minutes = (end - start) / MIN;
    if (!Number.isInteger(minutes)) reasons.push({
        code: "NOT_ON_INCREMENT",
        detail: "duration"
    });
    else {
        if (minutes % space.bookingIncrementMinutes !== 0) reasons.push({
            code: "NOT_ON_INCREMENT",
            detail: "duration"
        });
        if (minutes < space.minimumDurationMinutes) reasons.push({
            code: "BELOW_MIN_DURATION"
        });
        if (space.maximumDurationMinutes != null && minutes > space.maximumDurationMinutes) reasons.push({
            code: "ABOVE_MAX_DURATION"
        });
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["minuteOfLocalDay"])(start, schedule.tz) % space.bookingIncrementMinutes !== 0 || start % MIN !== 0) reasons.push({
        code: "NOT_ON_INCREMENT",
        detail: "start"
    });
    // Time that has already started may still be recorded when allowPast is set (a walk-in is under way), but time that is over never can.
    if (start < now && (!allowPast || end <= now)) reasons.push({
        code: "IN_THE_PAST"
    });
    const iv = {
        start,
        end
    };
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contains"])(ctx.base, iv)) reasons.push({
        code: "OUTSIDE_OPERATING_HOURS"
    });
    for (const b of ctx.blocks.filter((e)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["overlaps"])(e, iv)))reasons.push({
        code: "BLOCKED_BY_EXCEPTION",
        refId: b.id,
        refType: b.type,
        detail: b.reason ?? undefined
    });
    const mine = {
        start: start - space.setupBufferMinutes * MIN,
        end: end + space.cleanupBufferMinutes * MIN
    };
    for (const o of occupancies){
        const theirs = {
            start: o.start - o.setupBeforeMinutes * MIN,
            end: o.end + o.cleanupAfterMinutes * MIN
        };
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$intervals$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["overlaps"])(mine, theirs)) reasons.push({
            code: "CONFLICTS_WITH_BOOKING",
            refId: o.id,
            refType: o.kind
        });
    }
    return {
        bookable: reasons.length === 0,
        reasons
    };
}
function checkInterval(a) {
    const ctx = buildContext(a.schedule, a.start, Math.max(a.end, a.start + MIN));
    return evaluate(ctx, a.space, a.schedule, a.occupancies, a.start, a.end, a.now, a.allowPast ?? false);
}
function bookableStarts(a) {
    const { schedule, space } = a;
    const dayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfLocalDay"])(a.ymd, schedule.tz);
    const dayEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfNextLocalDay"])(a.ymd, schedule.tz);
    const ctx = buildContext(schedule, dayStart, dayEnd + a.durationMinutes * MIN);
    const out = [];
    for(let m = 0; m < 1440; m += space.bookingIncrementMinutes){
        const start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["zonedToUtc"])(a.ymd, m, schedule.tz);
        if (start < dayStart || start >= dayEnd) continue; // skipped by a DST gap
        const end = start + a.durationMinutes * MIN;
        if (evaluate(ctx, space, schedule, a.occupancies, start, end, a.now, a.allowPast ?? false).bookable) out.push({
            start,
            end
        });
    }
    return out;
}
}),"[project]/src/lib/availability/intervals.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/** Half-open time intervals [start, end) in epoch milliseconds. Pure functions; inputs are never mutated. */ __turbopack_context__.s([
    "clip",
    ()=>clip,
    "contains",
    ()=>contains,
    "intersect",
    ()=>intersect,
    "normalize",
    ()=>normalize,
    "overlaps",
    ()=>overlaps,
    "subtract",
    ()=>subtract,
    "totalMinutes",
    ()=>totalMinutes
]);
const overlaps = (a, b)=>a.start < b.end && b.start < a.end;
function normalize(list) {
    const sorted = list.filter((i)=>i.end > i.start).map((i)=>({
            start: i.start,
            end: i.end
        })).sort((a, b)=>a.start - b.start || a.end - b.end);
    const out = [];
    for (const i of sorted){
        const last = out[out.length - 1];
        if (last && i.start <= last.end) last.end = Math.max(last.end, i.end);
        else out.push(i);
    }
    return out;
}
function subtract(a, b) {
    const A = normalize(a);
    const B = normalize(b);
    const out = [];
    for (const iv of A){
        let cursor = iv.start;
        for (const cut of B){
            if (cut.end <= cursor) continue;
            if (cut.start >= iv.end) break;
            if (cut.start > cursor) out.push({
                start: cursor,
                end: cut.start
            });
            cursor = Math.max(cursor, cut.end);
            if (cursor >= iv.end) break;
        }
        if (cursor < iv.end) out.push({
            start: cursor,
            end: iv.end
        });
    }
    return out;
}
function intersect(a, b) {
    const A = normalize(a);
    const B = normalize(b);
    const out = [];
    let i = 0;
    let j = 0;
    while(i < A.length && j < B.length){
        const start = Math.max(A[i].start, B[j].start);
        const end = Math.min(A[i].end, B[j].end);
        if (end > start) out.push({
            start,
            end
        });
        if (A[i].end < B[j].end) i++;
        else j++;
    }
    return out;
}
function contains(list, iv) {
    if (!(iv.end > iv.start)) return false;
    return normalize(list).some((w)=>w.start <= iv.start && iv.end <= w.end);
}
const clip = (list, bounds)=>intersect(list, [
        bounds
    ]);
const totalMinutes = (list)=>normalize(list).reduce((n, i)=>n + (i.end - i.start) / 60_000, 0);
}),"[project]/src/lib/cloudinary.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "imageUrl",
    ()=>imageUrl
]);
const variants = {
    card: "c_fill,w_640,h_440,f_auto,q_auto",
    large: "c_limit,w_1600,f_auto,q_auto",
    thumb: "c_fill,w_240,h_170,f_auto,q_auto"
};
function imageUrl(cloudName, storageKey, variant) {
    if (!cloudName) return null;
    return `https://res.cloudinary.com/${cloudName}/image/upload/${variants[variant]}/${storageKey}`;
}
}),"[project]/src/lib/format.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SPACE_TYPES",
    ()=>SPACE_TYPES,
    "WEEKDAYS",
    ()=>WEEKDAYS,
    "clock",
    ()=>clock,
    "durationLabel",
    ()=>durationLabel,
    "naira",
    ()=>naira,
    "typeLabel",
    ()=>typeLabel
]);
const SPACE_TYPES = [
    {
        value: "meeting_room",
        label: "Meeting room"
    },
    {
        value: "boardroom",
        label: "Boardroom"
    },
    {
        value: "training_room",
        label: "Training room"
    },
    {
        value: "event_hall",
        label: "Event hall"
    },
    {
        value: "coworking_desk",
        label: "Coworking desk"
    },
    {
        value: "private_office",
        label: "Private office"
    },
    {
        value: "studio",
        label: "Studio"
    },
    {
        value: "other",
        label: "Other space"
    }
];
const typeLabel = (v)=>SPACE_TYPES.find((t)=>t.value === v)?.label ?? "Space";
function naira(kobo) {
    const whole = kobo % 100 === 0;
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        minimumFractionDigits: whole ? 0 : 2,
        maximumFractionDigits: 2
    }).format(kobo / 100);
}
const WEEKDAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
];
function clock(minute) {
    const h = Math.floor(minute / 60) % 24;
    const m = minute % 60;
    const ap = h >= 12 ? "pm" : "am";
    return `${h % 12 === 0 ? 12 : h % 12}${m ? `:${String(m).padStart(2, "0")}` : ""}${ap}`;
}
function durationLabel(minutes) {
    if (minutes < 60) return `${minutes} min`;
    const h = minutes / 60;
    return Number.isInteger(h) ? `${h} hour${h === 1 ? "" : "s"}` : `${Math.floor(h)}h ${minutes % 60}m`;
}
}),"[project]/src/lib/pricing.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/** Pure pricing. Integer kobo throughout; one rounding rule (half up, to the nearest kobo). No clock, no database. */ __turbopack_context__.s([
    "MAX_MINOR",
    ()=>MAX_MINOR,
    "derivePaymentStatus",
    ()=>derivePaymentStatus,
    "hourlyAmount",
    ()=>hourlyAmount,
    "quote",
    ()=>quote,
    "totalMinor",
    ()=>totalMinor
]);
const MAX_MINOR = 2_147_483_647; // PostgreSQL integer
function hourlyAmount(hourlyRateMinor, minutes) {
    return Math.floor((hourlyRateMinor * minutes + 30) / 60);
}
function quote(args) {
    const { durationMinutes, currency } = args;
    const option = args.options.find((o)=>o.durationMinutes === durationMinutes);
    if (option) return {
        basePriceMinor: option.priceMinor,
        breakdown: {
            model: "duration_option",
            durationMinutes,
            optionLabel: option.label,
            optionPriceMinor: option.priceMinor,
            currency
        }
    };
    if (args.hourlyPriceMinor == null) return null;
    return {
        basePriceMinor: hourlyAmount(args.hourlyPriceMinor, durationMinutes),
        breakdown: {
            model: "hourly",
            durationMinutes,
            hourlyRateMinor: args.hourlyPriceMinor,
            currency
        }
    };
}
function totalMinor(base, discount, extras) {
    return base - discount + extras;
}
function derivePaymentStatus(totalMinor, paidMinor, refundedMinor) {
    const net = paidMinor - refundedMinor;
    if (refundedMinor > 0 && net === 0) return "refunded";
    if (refundedMinor > 0 && net > 0) return "partially_refunded";
    if (net <= 0) return "unpaid";
    if (net >= totalMinor) return "paid";
    return "partially_paid";
}
}),"[project]/src/lib/time/zone.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/**
 * Time-zone helpers. Framework-free, no dependencies (uses Intl).
 *
 * Schedules are stored as LOCAL wall-clock times of the business (e.g. "09:00 Monday, Africa/Lagos") and instants as UTC.
 * Every conversion between the two goes through this file, so DST rules live in exactly one place.
 * Lagos has no DST, but the same code is tested against zones that do.
 */ __turbopack_context__.s([
    "addDays",
    ()=>addDays,
    "compareYmd",
    ()=>compareYmd,
    "daysBetween",
    ()=>daysBetween,
    "formatMinutes",
    ()=>formatMinutes,
    "isValidTimeZone",
    ()=>isValidTimeZone,
    "isoWeekday",
    ()=>isoWeekday,
    "localParts",
    ()=>localParts,
    "minuteOfLocalDay",
    ()=>minuteOfLocalDay,
    "offsetMinutesAt",
    ()=>offsetMinutesAt,
    "parseTimeOfDay",
    ()=>parseTimeOfDay,
    "parseYmd",
    ()=>parseYmd,
    "startOfLocalDay",
    ()=>startOfLocalDay,
    "startOfNextLocalDay",
    ()=>startOfNextLocalDay,
    "ymdFromUtc",
    ()=>ymdFromUtc,
    "ymdToString",
    ()=>ymdToString,
    "zonedToUtc",
    ()=>zonedToUtc
]);
const formatters = new Map();
function dtf(tz) {
    let f = formatters.get(tz);
    if (!f) {
        f = new Intl.DateTimeFormat("en-US", {
            timeZone: tz,
            hourCycle: "h23",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
        formatters.set(tz, f);
    }
    return f;
}
function isValidTimeZone(tz) {
    try {
        dtf(tz);
        return true;
    } catch  {
        return false;
    }
}
function localParts(utcMs, tz) {
    const out = {};
    for (const p of dtf(tz).formatToParts(new Date(utcMs)))if (p.type !== "literal") out[p.type] = Number(p.value);
    return {
        year: out.year,
        month: out.month,
        day: out.day,
        hour: out.hour % 24,
        minute: out.minute,
        second: out.second
    };
}
function offsetMinutesAt(utcMs, tz) {
    const p = localParts(utcMs, tz);
    const base = Math.floor(utcMs / 1000) * 1000;
    return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - base) / 60_000;
}
function zonedToUtc(ymd, minuteOfDay, tz) {
    const naive = Date.UTC(ymd.year, ymd.month - 1, ymd.day, 0, minuteOfDay);
    const first = naive - offsetMinutesAt(naive, tz) * 60_000;
    const off2 = offsetMinutesAt(first, tz);
    const second = naive - off2 * 60_000;
    return offsetMinutesAt(second, tz) === off2 ? second : first;
}
const ymdFromUtc = (utcMs, tz)=>{
    const p = localParts(utcMs, tz);
    return {
        year: p.year,
        month: p.month,
        day: p.day
    };
};
const minuteOfLocalDay = (utcMs, tz)=>{
    const p = localParts(utcMs, tz);
    return p.hour * 60 + p.minute;
};
function addDays(ymd, n) {
    const d = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day + n));
    return {
        year: d.getUTCFullYear(),
        month: d.getUTCMonth() + 1,
        day: d.getUTCDate()
    };
}
function isoWeekday(ymd) {
    const d = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day)).getUTCDay();
    return d === 0 ? 7 : d;
}
const ymdToString = (y)=>`${String(y.year).padStart(4, "0")}-${String(y.month).padStart(2, "0")}-${String(y.day).padStart(2, "0")}`;
function parseYmd(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return null;
    const ymd = {
        year: Number(m[1]),
        month: Number(m[2]),
        day: Number(m[3])
    };
    const d = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day));
    return d.getUTCFullYear() === ymd.year && d.getUTCMonth() === ymd.month - 1 && d.getUTCDate() === ymd.day ? ymd : null;
}
const compareYmd = (a, b)=>ymdToString(a).localeCompare(ymdToString(b));
const startOfLocalDay = (ymd, tz)=>zonedToUtc(ymd, 0, tz);
const startOfNextLocalDay = (ymd, tz)=>zonedToUtc(addDays(ymd, 1), 0, tz);
function daysBetween(from, toExclusive) {
    const out = [];
    for(let d = from; compareYmd(d, toExclusive) < 0 && out.length < 400; d = addDays(d, 1))out.push(d);
    return out;
}
const formatMinutes = (m)=>`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
function parseTimeOfDay(s) {
    const m = /^(\d{2}):(\d{2})$/.exec(s);
    if (!m) return null;
    const h = Number(m[1]);
    const min = Number(m[2]);
    if (min > 59 || h > 24 || h === 24 && min !== 0) return null;
    return h * 60 + min;
}
}),"[project]/src/server/db.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "callFn",
    ()=>callFn,
    "closePool",
    ()=>closePool,
    "pool",
    ()=>pool
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/env.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const g = globalThis;
function pool() {
    if (!g.__mpPool) g.__mpPool = new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["Pool"]({
        connectionString: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getEnv"])().DATABASE_URL,
        max: 5,
        idleTimeoutMillis: 20_000,
        connectionTimeoutMillis: 8_000
    });
    return g.__mpPool;
}
async function callFn(call, params) {
    const r = await pool().query(`SELECT ${call} AS r`, params);
    return r.rows[0].r;
}
async function closePool() {
    await g.__mpPool?.end();
    g.__mpPool = undefined;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/src/server/marketplace/params.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PAGE_SIZE",
    ()=>PAGE_SIZE,
    "SORTS",
    ()=>SORTS,
    "parseSearch",
    ()=>parseSearch,
    "slotQuery",
    ()=>slotQuery,
    "toQuery",
    ()=>toQuery,
    "uuidSchema",
    ()=>uuidSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z .coerce>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
;
;
const PAGE_SIZE = 12;
const SORTS = [
    "newest",
    "price_asc",
    "price_desc",
    "capacity_desc"
];
const first = (v)=>(Array.isArray(v) ? v[0] : v) ?? "";
const intOrNull = (v, max)=>{
    const n = Number(v);
    return v.trim() !== "" && Number.isInteger(n) && n > 0 && n <= max ? n : null;
};
function parseSearch(raw) {
    const type = first(raw.type);
    const sort = first(raw.sort);
    return {
        q: first(raw.q).trim().slice(0, 80),
        city: first(raw.city).trim().slice(0, 60),
        type: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SPACE_TYPES"].some((t)=>t.value === type) ? type : "",
        capacity: intOrNull(first(raw.capacity), 5000),
        maxPriceNaira: intOrNull(first(raw.max), 21_000_000),
        sort: SORTS.includes(sort) ? sort : "newest",
        page: intOrNull(first(raw.page), 500) ?? 1
    };
}
function toQuery(p) {
    const u = new URLSearchParams();
    if (p.q) u.set("q", p.q);
    if (p.city) u.set("city", p.city);
    if (p.type) u.set("type", p.type);
    if (p.capacity) u.set("capacity", String(p.capacity));
    if (p.maxPriceNaira) u.set("max", String(p.maxPriceNaira));
    if (p.sort && p.sort !== "newest") u.set("sort", p.sort);
    if (p.page && p.page > 1) u.set("page", String(p.page));
    const s = u.toString();
    return s ? `?${s}` : "";
}
const slotQuery = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    date: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().regex(/^\d{4}-\d{2}-\d{2}$/),
    duration: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(15).max(24 * 60)
});
const uuidSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().uuid();
}),"[project]/src/server/marketplace/service.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "MAX_DAYS_AHEAD",
    ()=>MAX_DAYS_AHEAD,
    "MIN_NOTICE_MINUTES",
    ()=>MIN_NOTICE_MINUTES,
    "MarketplaceError",
    ()=>MarketplaceError,
    "durationChoices",
    ()=>durationChoices,
    "getFacets",
    ()=>getFacets,
    "getSpace",
    ()=>getSpace,
    "listSlots",
    ()=>listSlots,
    "listSpaceIds",
    ()=>listSpaceIds,
    "searchSpaces",
    ()=>searchSpaces
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/db.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/env.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cloudinary$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cloudinary.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$engine$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/availability/engine.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pricing.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/time/zone.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/server/marketplace/params.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
const MIN_NOTICE_MINUTES = 120;
const MAX_DAYS_AHEAD = 120;
const MIN = 60_000;
const DAY = 86_400_000;
const cloud = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getEnv"])().CLOUDINARY_CLOUD_NAME;
const pics = (keys, v)=>keys.map((k)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cloudinary$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["imageUrl"])(cloud(), k, v)).filter((u)=>!!u);
async function searchSpaces(p) {
    const r = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["callFn"])("mp_search($1,$2,$3,$4,$5,$6,$7,$8)", [
        p.q || null,
        p.city || null,
        p.type || null,
        p.capacity,
        p.maxPriceNaira ? p.maxPriceNaira * 100 : null,
        p.sort === "newest" ? null : p.sort,
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PAGE_SIZE"],
        (p.page - 1) * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PAGE_SIZE"]
    ]);
    return {
        total: r.total,
        page: p.page,
        pages: Math.max(1, Math.ceil(r.total / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PAGE_SIZE"])),
        rows: r.rows.map((x)=>({
                ...x,
                images: pics(x.images, "card")
            }))
    };
}
const getFacets = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["callFn"])("mp_facets()", []);
function durationChoices(s) {
    const max = Math.min(s.maximumDurationMinutes ?? 12 * 60, 12 * 60);
    const set = new Set();
    for (const o of s.priceOptions)if (o.durationMinutes >= s.minimumDurationMinutes && o.durationMinutes <= max) set.add(o.durationMinutes);
    set.add(s.minimumDurationMinutes);
    for(let m = 60; m <= max && set.size < 12; m += 60)if (m >= s.minimumDurationMinutes && m % s.bookingIncrementMinutes === 0) set.add(m);
    return [
        ...set
    ].filter((m)=>m % s.bookingIncrementMinutes === 0 && m >= s.minimumDurationMinutes && m <= max).sort((a, b)=>a - b);
}
async function getSpace(id, opts = {}) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["uuidSchema"].safeParse(id).success) return null;
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["callFn"])("mp_space($1::uuid)", [
        id
    ]);
    if (!s) return null;
    const now = opts.now ?? Date.now();
    const large = pics(s.images, "large");
    const thumb = pics(s.images, "thumb");
    return {
        ...s,
        images: large.map((l, i)=>({
                large: l,
                thumb: thumb[i] ?? l
            })),
        durations: durationChoices(s),
        today: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ymdToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ymdFromUtc"])(now, s.timezone)),
        maxDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ymdToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ymdFromUtc"])(now + MAX_DAYS_AHEAD * DAY, s.timezone))
    };
}
async function listSpaceIds() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["callFn"])("mp_space_ids()", []);
}
class MarketplaceError extends Error {
    status;
    constructor(status, message){
        super(message), this.status = status;
    }
}
async function listSlots(spaceId, q, opts = {}) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$marketplace$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["uuidSchema"].safeParse(spaceId).success) throw new MarketplaceError(404, "This space isn't available.");
    const ymd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseYmd"])(q.date);
    if (!ymd) throw new MarketplaceError(422, "Choose a real date.");
    const now = opts.now ?? Date.now();
    // The venue's zone comes back with the facts, so read a window a couple of days either side of the date (zones differ from UTC by under a day).
    const utcDay = Date.UTC(ymd.year, ymd.month - 1, ymd.day);
    const wide = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$server$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["callFn"])("mp_space_facts($1::uuid, $2::timestamptz, $3::timestamptz)", [
        spaceId,
        new Date(utcDay - 2 * DAY).toISOString(),
        new Date(utcDay + 3 * DAY + q.durationMinutes * MIN).toISOString()
    ]);
    if (!wide) throw new MarketplaceError(404, "This space isn't available.");
    const tz = wide.timezone;
    const dayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfLocalDay"])(ymd, tz);
    const dayEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfNextLocalDay"])(ymd, tz);
    const base = {
        date: q.date,
        timezone: tz,
        durationMinutes: q.durationMinutes,
        priceMinor: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["quote"])({
            hourlyPriceMinor: wide.space.hourlyPriceMinor,
            options: wide.priceOptions,
            durationMinutes: q.durationMinutes,
            currency: wide.space.currency
        })?.basePriceMinor ?? null
    };
    if (dayEnd <= now) return {
        ...base,
        slots: [],
        message: "That date has passed."
    };
    if (dayStart > now + MAX_DAYS_AHEAD * DAY) return {
        ...base,
        slots: [],
        message: `Bookings open up to ${MAX_DAYS_AHEAD} days ahead.`
    };
    if (q.durationMinutes < wide.space.minimumDurationMinutes || wide.space.maximumDurationMinutes && q.durationMinutes > wide.space.maximumDurationMinutes || q.durationMinutes % wide.space.bookingIncrementMinutes !== 0) {
        return {
            ...base,
            slots: [],
            message: "This space can't be booked for that length."
        };
    }
    const f = wide;
    const terms = {
        operationalStatus: "active",
        minimumDurationMinutes: f.space.minimumDurationMinutes,
        maximumDurationMinutes: f.space.maximumDurationMinutes,
        bookingIncrementMinutes: f.space.bookingIncrementMinutes,
        setupBufferMinutes: f.space.setupBufferMinutes,
        cleanupBufferMinutes: f.space.cleanupBufferMinutes
    };
    const schedule = {
        tz,
        rules: f.rules,
        exceptions: f.exceptions.map((e, i)=>({
                id: `e${i}`,
                type: e.type,
                start: Date.parse(e.startsAt),
                end: Date.parse(e.endsAt),
                reason: null
            }))
    };
    const occupancies = f.occupancies.map((o, i)=>({
            id: `o${i}`,
            start: Date.parse(o.start),
            end: Date.parse(o.end),
            setupBeforeMinutes: o.setup,
            cleanupAfterMinutes: o.cleanup,
            kind: "confirmed"
        }));
    const earliest = now + MIN_NOTICE_MINUTES * MIN;
    const slots = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$availability$2f$engine$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["bookableStarts"])({
        space: terms,
        schedule,
        occupancies,
        now,
        ymd,
        durationMinutes: q.durationMinutes
    }).filter((s)=>s.start >= earliest).map((s)=>({
            start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMinutes"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["minuteOfLocalDay"])(s.start, tz)),
            endLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMinutes"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$time$2f$zone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["minuteOfLocalDay"])(s.end, tz))
        }));
    return {
        ...base,
        slots,
        message: slots.length ? null : "No times are free on this date. Try another day or a shorter length."
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/apple-icon.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/apple-icon.099hr51h4ig7o.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/src/app/icon.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.1svx23fl99ou8.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/src/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0zxxg_q3z_4za._.js.map