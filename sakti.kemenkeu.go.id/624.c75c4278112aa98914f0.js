(window.webpackJsonp = window.webpackJsonp || []).push([
    [624], {
        "++lx": function(l, n, e) {
            "use strict";
            e.r(n);
            var t = e("CcnG"),
                i = e("Ip0R"),
                a = e("tdLY"),
                u = e.n(a);
            Object(i.registerLocaleData)(u.a, "id");
            var o = function() {},
                r = e("pMnS"),
                s = e("QVyK"),
                d = e("66nc"),
                p = e("VSng"),
                c = e("wLHA"),
                f = e("/3G7"),
                g = e("SVXH"),
                m = e("7LN8"),
                h = e("9uU2"),
                v = e("gIcY"),
                b = e("nciF"),
                I = e("Pk20"),
                k = e("3odD"),
                S = e("ZYCi"),
                T = e("mrSG"),
                A = e("Xm7Z"),
                R = e("Ve0Q"),
                y = e("2ZlV"),
                P = e("irfP"),
                x = e("sK1a"),
                M = e("7tmh"),
                E = e("Ui3N"),
                N = e("LecQ"),
                C = function() {},
                w = e("AytR"),
                D = e("t/Na"),
                _ = w.a.PROD_API_URL_AUTH + "/adm/todolist",
                L = function() {
                    function l(l) {
                        this.httpClient = l
                    }
                    return l.prototype.getToDoList = function(l, n) {
                        var e = {
                            kodeSatker: l,
                            tahunAnggaran: n
                        };
                        return this.httpClient.post(_ + "/getToDoList", e)
                    }, l.prototype.getDetailTodo = function(l, n, e) {
                        var t = {
                            kodeSatker: l,
                            tahunAnggaran: n,
                            entity: e
                        };
                        return this.httpClient.post(_ + "/getDetail", t)
                    }, l.ngInjectableDef = t.defineInjectable({
                        factory: function() {
                            return new l(t.inject(D.HttpClient))
                        },
                        token: l,
                        providedIn: "root"
                    }), l
                }(),
                j = e("x9+F"),
                B = e("AdKe"),
                O = (e("24Yq"), e("D/F8")),
                K = function() {
                    function l(l, n, e, t, i, a, u, o, r, s, d, p, c) {
                        this.router = l, this.masterReferensi = n, this.adminAclService = e, this.aclService = t, this.loginWrapperService = i, this.activatedRoute = a, this.toDoListService = u, this.datepipe = o, this.pejabatService = r, this.pejabatSorService = s, this.confirmationService = d, this.messageService = p, this.sertifikatPejabatService = c, this.example = new M.a, this.pagingInfo = new N.a, this.notConfirmed = [], this.isPandu = !1, this.isDsBssn = !1, this.statusDsBssn = "", this.dsBssn = "", this.isPejabatPbn = !1, this.statusSimaspaten = "", this.jenisSertifikat = "", this.isSatker = !1, this.items = [], this.tempItems = [], this.emptyMessage = "", this.hasTodo = !0, this.expiredSoon = !1, this.daysExpiredDs = 0, this.daysExpiredSertifikat = 0, this.listBlokir = [], this.generatePkipa = !1, this.showNotifikasiExpired = !1, this.todoOptions = [{
                            label: "Semua",
                            value: "ALL"
                        }, {
                            label: "Admin",
                            value: "ADM"
                        }, {
                            label: "Anggaran",
                            value: "ANG"
                        }, {
                            label: "Bendahara",
                            value: "BEN"
                        }, {
                            label: "Komitmen",
                            value: "KOM"
                        }, {
                            label: "Pembayaran",
                            value: "PEM"
                        }, {
                            label: "Persediaan",
                            value: "PER"
                        }, {
                            label: "Aset",
                            value: "MAT"
                        }, {
                            label: "GLP",
                            value: "GLP"
                        }, {
                            label: "Piutang",
                            value: "ARE"
                        }]
                    }
                    return l.prototype.ngOnInit = function() {
                        return T.b(this, void 0, void 0, (function() {
                            var l = this;
                            return T.e(this, (function(n) {
                                switch (n.label) {
                                    case 0:
                                        return A.a.setItem2("sertifPejabat", "1"), this.checkPanduSakti(), this.loginWrapper = this.loginWrapperService.loginWrapper, [4, this.masterReferensi.findByKodeGroup("PKIPA").toPromise().then((function(n) {
                                            if (n.status) {
                                                l.listMasterReferensi = n.object;
                                                for (var e = 0, t = l.listMasterReferensi; e < t.length; e++) {
                                                    var i = t[e];
                                                    "PKIPA_IS_IMPLEMENTED" === i.id && (l.stepPiloting = i.nilai), "PKIPA_UNIT_PILOTING" === i.id && (l.listUnitPiloting = i.nilai)
                                                }
                                            } else l.messageService.add({
                                                severity: "error",
                                                summary: "Warning",
                                                detail: "Gagal menginisiasi referensi piloting PKIPA!",
                                                key: "main-toast"
                                            })
                                        }))];
                                    case 1:
                                        return n.sent(), void 0 !== this.stepPiloting && null !== this.stepPiloting && void 0 !== this.listUnitPiloting && null !== this.listUnitPiloting && ("2" === this.stepPiloting || "1" === this.stepPiloting && this.listUnitPiloting.includes(this.loginWrapperService.loginWrapper.unitId)) && (this.generatePkipa = !0), this.loginWrapperService.loginWrapper.listRoles.includes("SPMKPA_APPROVER") || this.loginWrapperService.loginWrapper.listRoles.includes("BEN_PENG") || this.loginWrapperService.loginWrapper.listRoles.includes("SPM_APPROVAL") || this.loginWrapperService.loginWrapper.listRoles.includes("KOMITMEN_APPROVER") ? this.generatePkipa ? [4, this.pejabatSorService.getListJabatanTerblokir().toPromise().then((function(n) {
                                            n.status ? (l.listBlokir = n.object, l.listBlokir.length > 0 ? (A.a.setItem2("sor", "1"), l.confirmationService.confirm({
                                                key: "ok-confirm-dialog",
                                                header: "Blokir PKIPA",
                                                message: "Belum Tanda Tangan PKIPA, dikenakan sanksi blokir transaksi pada modul BENDAHARA / KOMITMEN / PEMBAYARAN!",
                                                accept: function() {}
                                            }), l.router.navigate(["/admin/admStatementOfResponsibility"])) : (A.a.setItem2("sor", "0"), l.checkData())) : (A.a.setItem2("sor", "0"), l.checkData())
                                        }))] : [3, 3] : [3, 5];
                                    case 2:
                                        return n.sent(), [3, 4];
                                    case 3:
                                        A.a.setItem2("sor", "0"), this.checkData(), n.label = 4;
                                    case 4:
                                        return [3, 6];
                                    case 5:
                                        A.a.setItem2("sor", "0"), this.checkData(), n.label = 6;
                                    case 6:
                                        return [2]
                                }
                            }))
                        }))
                    }, l.prototype.checkData = function() {
                        return T.b(this, void 0, void 0, (function() {
                            var l, n, e, t = this;
                            return T.e(this, (function(i) {
                                switch (i.label) {
                                    case 0:
                                        return this.loginWrapper.jenisLogin != E.c.PUSAT && this.loginWrapper.jenisLogin != E.c.KEMENTERIAN && this.loginWrapper.jenisLogin != E.c.UNIT ? [3, 2] : [4, this.checkDsPejabat()];
                                    case 1:
                                        i.sent(), i.label = 2;
                                    case 2:
                                        return this.loginWrapper.jenisLogin != E.c.SATKER ? [3, 7] : (this.isSatker = !0, [4, this.checkDsPejabat()]);
                                    case 3:
                                        return i.sent(), [4, this.checkSimaspatenPejabat()];
                                    case 4:
                                        return i.sent(), [4, this.checkNotifikasiExpired()];
                                    case 5:
                                        return i.sent(), (new Date).toAsiaJakarta().getFullYear() != this.loginWrapper.tahunAnggaran ? [3, 7] : [4, this.findToDoLists()];
                                    case 6:
                                        i.sent(), i.label = 7;
                                    case 7:
                                        return this.mapTanggalKonfirm = new Map, A.a.hasItem("ktrgn") ? (l = "", n = "", e = "", [4, this.masterReferensi.findByKodeGroup("PEMUTAKHIRAN_NIK").toPromise().then((function(i) {
                                            return T.b(t, void 0, void 0, (function() {
                                                var t, a, u, o, r;
                                                return T.e(this, (function(s) {
                                                    if (i.status && i.object.length > 0)
                                                        for (t = i.object, a = 0, u = t; a < u.length; a++) o = u[a], this.mapTanggalKonfirm.set(o.id, o.nilai), l = this.mapTanggalKonfirm.get("TANGGAL_BUKA_NIK"), n = this.mapTanggalKonfirm.get("TANGGAL_NONAKTIF_NIK"), e = this.mapTanggalKonfirm.get("PEMUTAKHIRAN_NIK"), r = this.mapTanggalKonfirm.get("NIK_MATCH_LEVEL_NOTIFIKASI"), "true" === e ? (this.konfirmNIK = !0, A.a.getItem2("ktrgn") >= r ? this.isConfirmed = !0 : this.isConfirmed = !1, this.pagingInfo.retrieveAll = !0) : this.konfirmNIK = !1;
                                                    return [2]
                                                }))
                                            }))
                                        }))]) : [3, 9];
                                    case 8:
                                        return i.sent(), this.tglMulai = l, this.tglNonAktif = n, [3, 10];
                                    case 9:
                                        this.konfirmNIK = !1, i.label = 10;
                                    case 10:
                                        return [2]
                                }
                            }))
                        }))
                    }, l.prototype.checkPanduSakti = function() {
                        return T.b(this, void 0, void 0, (function() {
                            return T.e(this, (function(l) {
                                return A.a.hasItem("training") && (this.isPandu = A.a.getItem2("training")), [2]
                            }))
                        }))
                    }, l.prototype.checkDsBssn = function(l) {
                        return T.b(this, void 0, void 0, (function() {
                            var n = this;
                            return T.e(this, (function(e) {
                                switch (e.label) {
                                    case 0:
                                        return this.loading = !0, [4, this.adminAclService.checkStatusDsBssn2(l).toPromise().then((function(e) {
                                            return T.b(n, void 0, void 0, (function() {
                                                var n, t, i, a, u, o, r, s, d, p;
                                                return T.e(this, (function(c) {
                                                    switch (c.label) {
                                                        case 0:
                                                            return this.loading = !1, e.status ? (n = e.message.split("#")[0], t = e.message.split("#")[1], i = e.object, "" === t || null == t || "00-00-0000" === t ? [3, 3] : (a = t.split("-"), u = a[0], o = a[1], r = a[2], o ? (s = new Date(+r, +o - 1, +u), d = new Date, (p = Math.floor((s.getTime() - d.getTime()) / 1e3 / 60 / 60 / 24)) < 0 ? [4, this.adminAclService.checkStatusDsBssn(l).toPromise().then((function(l) {
                                                                if (l && l.status) {
                                                                    var e = l.message.split("#")[0],
                                                                        a = l.message.split("#")[1];
                                                                    if ((e !== n || a !== t) && (n = e, t = a, i = l.object, t && "00-00-0000" !== t)) {
                                                                        var u = t.split("-"),
                                                                            o = u[0],
                                                                            r = u[1],
                                                                            c = u[2];
                                                                        r && (s = new Date(+c, +r - 1, +o), p = Math.floor((s.getTime() - d.getTime()) / 1e3 / 60 / 60 / 24))
                                                                    }
                                                                }
                                                            }))] : [3, 2]) : [3, 3])) : [3, 4];
                                                        case 1:
                                                            c.sent(), c.label = 2;
                                                        case 2:
                                                            this.tglDaluarsaBssn = s, this.datepipe.transform(this.tglDaluarsaBssn, "dd MMMM yyyy"), this.daysExpiredDs = p, this.daysExpiredDs <= 30 && (this.expiredSoon = !0), c.label = 3;
                                                        case 3:
                                                            this.statusDsBssn = n, this.dsBssn = i, this.isDsBssn = !0, c.label = 4;
                                                        case 4:
                                                            return [2]
                                                    }
                                                }))
                                            }))
                                        }))];
                                    case 1:
                                        return e.sent(), [2]
                                }
                            }))
                        }))
                    }, l.prototype.checkDsPejabat = function() {
                        return T.b(this, void 0, void 0, (function() {
                            return T.e(this, (function(l) {
                                switch (l.label) {
                                    case 0:
                                        return this.loginWrapper.listRoles.includes("SPM_APPROVAL") || this.loginWrapper.listRoles.includes("SPM_VALIDATOR") || this.loginWrapper.listRoles.includes("SPMKPA_APPROVER") || this.loginWrapper.listRoles.includes("ADMIN_SERVER") || this.loginWrapper.listRoles.includes("BEN_PENG") || this.loginWrapper.listRoles.includes("DIPA_UNIT_APPROVER") || this.loginWrapper.listRoles.includes("DIPA_KEMENTERIAN_APPROVER") || this.loginWrapper.listRoles.includes("BEN_PEN") ? [4, this.checkDsBssn(this.loginWrapper.nik)] : [3, 2];
                                    case 1:
                                        l.sent(), l.label = 2;
                                    case 2:
                                        return [2]
                                }
                            }))
                        }))
                    }, l.prototype.checkSimaspatenPejabat = function() {
                        return T.b(this, void 0, void 0, (function() {
                            var l, n, e, t, i, a, u, o, r, s, d;
                            return T.e(this, (function(p) {
                                switch (p.label) {
                                    case 0:
                                        return this.loginWrapperService.loginWrapper && this.loginWrapperService.loginWrapper.userId.includes("sakti") ? [2] : (this.loading = !0, l = null, [4, this.isValidasiSimaspatenAktif()]);
                                    case 1:
                                        if (n = p.sent(), this.loginWrapper.listRoles.includes("BEN_PENG") ? l = "BENPENG" : this.loginWrapper.listRoles.includes("BEN_PEN") ? l = "BENPEN" : this.loginWrapper.listRoles.includes("SPM_APPROVAL") ? l = "SNT" : this.loginWrapper.listRoles.includes("SPM_VALIDATOR") ? l = "PNT" : this.loginWrapper.listRoles.includes("BEN_BPP") && (l = "BPP"), !l) return this.loading = !1, [2];
                                        p.label = 2;
                                    case 2:
                                        return p.trys.push([2, 6, , 7]), [4, this.sertifikatPejabatService.getSertifikat(this.loginWrapper.nip, this.loginWrapper.nik, l, this.loginWrapper.satkerId).toPromise()];
                                    case 3:
                                        return e = p.sent(), t = null, i = !1, e.object ? (t = e.object, a = new Date(t.tanggal_expired), u = new Date, Math.floor((a.getTime() - u.getTime()) / 1e3 / 60 / 60 / 24) < 0 && (i = !0)) : i = !0, i ? [4, this.sertifikatPejabatService.refreshSertifikat(this.loginWrapper.nip, this.loginWrapper.nik, l, this.loginWrapper.satkerId).toPromise()] : [3, 5];
                                    case 4:
                                        (o = p.sent()).status && o.object && (t = o.object), p.label = 5;
                                    case 5:
                                        return this.loading = !1, t ? (t.nik === t.no_sertifikat ? (this.statusSimaspaten = t.jenis || "Dispensasi", this.jenisSertifikat = "DISPENSASI") : (this.statusSimaspaten = t.no_sertifikat, this.jenisSertifikat = t.jenis), this.expiredSertifikat = new Date(t.tanggal_expired), (r = new Date(this.expiredSertifikat)).setDate(r.getDate() - 45), this.deadlineExtension = r, s = new Date, this.daysExpiredSertifikat = Math.floor((this.expiredSertifikat.getTime() - s.getTime()) / 1e3 / 60 / 60 / 24), this.daysExpiredSertifikat < 0 && n && "999" != this.loginWrapper.deptId && A.a.setItem2("sertifPejabat", "0"), this.isPejabatPbn = !0, [3, 7]) : (this.statusSimaspaten = e.message, this.jenisSertifikat = "NO_CERTIFICATE", this.isPejabatPbn = !0, !this.loginWrapperService.loginWrapper.userId.includes("sakti") && n && "999" != this.loginWrapper.deptId && A.a.setItem2("sertifPejabat", "0"), [2]);
                                    case 6:
                                        return d = p.sent(), n && "999" != this.loginWrapper.deptId && A.a.setItem2("sertifPejabat", "0"), console.error("Error checking SIMASPATEN certificate:", d), this.loading = !1, [3, 7];
                                    case 7:
                                        return this.checkNotifikasiExpired(), [2]
                                }
                            }))
                        }))
                    }, l.prototype.checkNotifikasiExpired = function() {
                        return T.b(this, void 0, void 0, (function() {
                            var l, n, e;
                            return T.e(this, (function(t) {
                                return this.isPejabatPbn && "DISPENSASI" !== this.jenisSertifikat && "NO_CERTIFICATE" !== this.jenisSertifikat && this.daysExpiredSertifikat < 180 && this.daysExpiredSertifikat >= 45 && (l = "notifikasi_sertifikat_expired_date", n = (new Date).toISOString().split("T")[0], e = "", (e = A.a.hasItem(l, !0) ? A.a.getItem2(l, !0) : "") && e === n || (this.showNotifikasiExpired = !0)), [2]
                            }))
                        }))
                    }, l.prototype.isValidasiSimaspatenAktif = function() {
                        return T.b(this, void 0, void 0, (function() {
                            return T.e(this, (function(l) {
                                switch (l.label) {
                                    case 0:
                                        return [4, this.masterReferensi.get("VALIDATE_SIMASPATEN").toPromise()];
                                    case 1:
                                        return [2, "1" === l.sent().object.nilai]
                                }
                            }))
                        }))
                    }, l.prototype.closeNotifikasiExpired = function() {
                        var l = (new Date).toISOString().split("T")[0];
                        A.a.setItem2("notifikasi_sertifikat_expired_date", l, !0), this.showNotifikasiExpired = !1
                    }, l.prototype.pemutakhiranMandiri = function() {
                        this.router.navigate(["/admin/admUpdatingPenggunaMandiriForm"])
                    }, l.prototype.adminNotifikasi = function() {
                        return T.b(this, void 0, void 0, (function() {
                            var l, n;
                            return T.e(this, (function(e) {
                                switch (e.label) {
                                    case 0:
                                        return l = [], this.example.kodeSatker = this.loginWrapper.satkerId, this.example.tipe = E.a.GetJenisLogin(this.loginWrapperService.loginWrapper.jenisLogin), [4, this.adminAclService.findUsersByLoginWrapperAndExamplePaginated(this.loginWrapper, this.example, !1, this.pagingInfo).toPromise().then((function(n) {
                                            if (n.status)
                                                for (var e = 0, t = n.object.dataLists; e < t.length; e++) {
                                                    var i = t[e];
                                                    (null === i.levelNik || void 0 === i.levelNik || null !== i.levelNik && i.levelNik < 90) && l.push(i.nama)
                                                }
                                        }))];
                                    case 1:
                                        return e.sent(), n = [], this.notConfirmed = l.filter((function(l) {
                                            if (!n.includes(l)) return n.push(l), !0
                                        })), [2]
                                }
                            }))
                        }))
                    }, l.prototype.showNotConfirmed = function() {
                        this.satkerKode = this.loginWrapper.satkerId, this.dialogNotConfirm = !0
                    }, l.prototype.showToDoLists = function(l) {
                        console.log("data", l);
                        var n = {
                            data: l
                        };
                        (new Map).set("data", n), this.router.navigate(["ToDoLists"], {
                            state: {
                                data: n,
                                kodeSatker: this.loginWrapper.satkerId,
                                thang: this.loginWrapper.tahunAnggaran.toString()
                            },
                            relativeTo: this.activatedRoute
                        })
                    }, l.prototype.onToDoChange = function(l) {
                        var n = l.value;
                        if ("ALL" !== n) {
                            var e = "";
                            "ADM" == n ? e = "administrasi" : "ANG" == n ? e = "anggaran" : "BEN" == n ? e = "bendahara" : "KOM" == n ? e = "komitmen" : "PEM" == n ? e = "pembayaran" : "PER" == n ? e = "persediaan" : "MAT" == n ? e = "aset tetap" : "ARE" == n ? e = "piutang" : "GLP" == n && (e = "pelaporan"), this.emptyMessage = "Whoa, Good Job!\nRenggangkan pinggang, rehatkan pikiran.\nTenangkan hati, saat ini tak ada To-Do-List pada modul " + e + ".";
                            var t = this.tempItems.filter((function(l) {
                                return l.prioritas === n
                            }));
                            this.items = t
                        } else this.items = this.tempItems
                    }, l.prototype.findToDoLists = function() {
                        return T.b(this, void 0, void 0, (function() {
                            var l, n;
                            return T.e(this, (function(e) {
                                this.loading = !0, "";
                                try {
                                    this.loading = !1, this.isDsBssn && ((l = new C).judul = "", l.jumlah = 1, l.modul = "STATUS DIGITAL SIGNATURE", l.prioritas = "ADM", this.tempItems.add(l)), this.isPejabatPbn && ((n = new C).judul = "", n.jumlah = 1, n.modul = "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN", n.prioritas = "ADM", this.tempItems.add(n)), this.items = this.tempItems, this.hasTodo = 0 !== this.tempItems.length || 0 !== this.items.length
                                } catch (t) {
                                    console.error(t), this.loading = !1
                                }
                                return [2]
                            }))
                        }))
                    }, l.prototype.showStatusDs = function() {
                        this.router.navigate(["/admin/admDigitalSignatureForm"])
                    }, l.prototype.showStatusSertifikat = function() {
                        var l = this.aclService.formMenuLists.find((function(l) {
                            if (!l.routerLink) return !1;
                            var n = Array.isArray(l.routerLink) ? l.routerLink[0] : l.routerLink;
                            return n && n.includes("admPejabatForm")
                        }));
                        if (l) {
                            if (l.command) try {
                                l.command({
                                    originalEvent: null,
                                    item: l
                                })
                            } catch (n) {
                                console.error("Error executing command:", n)
                            }
                            l.queryParams ? this.router.navigate(l.routerLink, {
                                queryParams: l.queryParams
                            }) : this.router.navigate(l.routerLink)
                        }
                    }, l
                }(),
                V = e("oygf"),
                W = e("4Vzq"),
                U = [
                    ["li.notconfirm[_ngcontent-%COMP%]{list-style-type:decimal;font-size:16px;margin:5px 0}.logo-dashboard[_ngcontent-%COMP%]{padding:50px 0 80px 30px}.status-ds[_ngcontent-%COMP%]{margin-top:50px}.selamat-datang[_ngcontent-%COMP%]{color:#4169e1}.sakti-dashboard[_ngcontent-%COMP%]{max-width:240px}@media only screen and (max-width:600px){.logo-dashboard[_ngcontent-%COMP%]{padding:230px 0 0 30px}.status-ds[_ngcontent-%COMP%]{margin-top:20px}.selamat-datang[_ngcontent-%COMP%]{text-align:center}.sakti-dashboard[_ngcontent-%COMP%]{display:block;margin-left:auto;margin-right:auto}}.background-dashboard.renja[_ngcontent-%COMP%]{background:url(ilustrasi_modul.afceb89ec6ae2601ac9b.svg) top right/contain no-repeat content-box border-box #fff;padding-right:40px;min-height:80vh}.background-dashboard[_ngcontent-%COMP%]{background:url(ilustrasi_logo_sakti.1b5f6c56727edb57200e.svg) top right/contain no-repeat content-box border-box #fff;padding-right:40px;min-height:80vh}@media only screen and (max-width:600px){.background-dashboard[_ngcontent-%COMP%]{background:url(logo_sakti_polos.d70c33f09c9696909437.svg) top center/auto 50% no-repeat #fff}}[_nghost-%COMP%]     .ui-unselectable-text{margin-left:0}.wrapper-badge[_ngcontent-%COMP%]{display:flex;justify-content:flex-start;align-items:center;min-height:10px}.yellow-badge[_ngcontent-%COMP%]{display:inline-block;padding:5px 15px;border-radius:5px;text-align:center;background:#ffba01;color:#333;font-size:9px}.green-badge[_ngcontent-%COMP%]{display:inline-block;padding:5px 15px;border-radius:5px;text-align:center;background:#5cb85c;color:#fff;font-size:9px}.modul-badge[_ngcontent-%COMP%]{display:inline-block;padding:5px 15px;border-radius:5px;text-align:center;background:#dee3eb;font-size:9px;font-weight:700}.blue-badge[_ngcontent-%COMP%]{display:inline-block;padding:5px 15px;border-radius:5px;text-align:center;background:#007bff;color:#fff;font-size:9px}.red-badge[_ngcontent-%COMP%]{display:inline-block;padding:5px 15px;border-radius:5px;text-align:center;background:#d9534f;color:#fff;font-size:9px}.empty-page[_ngcontent-%COMP%]{max-width:100vw;margin:0}.empty-todo[_ngcontent-%COMP%]{background:url(whoa.8875334ed16ff11ec1ab.svg) top left/cover no-repeat #fff;max-width:100%;height:calc(100vh - 125px)}@media only screen and (max-width:600px){.empty-todo[_ngcontent-%COMP%]{background-size:150%;min-height:50vh}}[_nghost-%COMP%]     .ui-dataview-emptymessage{background:url(sakti_mantap.dd38ae1535a2c21792ef.svg) top center/100px no-repeat;padding-top:135px;margin-top:10px;text-align:center;font-weight:600;font-size:16px;white-space:pre-line}"]
                ],
                F = t["\u0275crt"]({
                    encapsulation: 0,
                    styles: U,
                    data: {}
                });

            function G(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 11, "p-dialog", [
                    ["draggable", "false"],
                    ["header", "Yth. Pengguna SAKTI"],
                    ["modal", "true"],
                    ["width", "400"]
                ], null, [
                    [null, "visibleChange"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "visibleChange" === n && (t = !1 != !(i.isConfirmed = e) && t);
                    return t
                }), s.b, s.a)), t["\u0275did"](1, 180224, null, 2, d.Dialog, [t.ElementRef, t.Renderer2, t.NgZone], {
                    visible: [0, "visible"],
                    header: [1, "header"],
                    draggable: [2, "draggable"],
                    modal: [3, "modal"],
                    closeOnEscape: [4, "closeOnEscape"],
                    closable: [5, "closable"],
                    width: [6, "width"]
                }, {
                    visibleChange: "visibleChange"
                }), t["\u0275qud"](603979776, 1, {
                    headerFacet: 1
                }), t["\u0275qud"](603979776, 2, {
                    footerFacet: 1
                }), (l()(), t["\u0275eld"](4, 0, null, 1, 4, "div", [
                    ["style", "font-size: 16px"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](5, 0, null, null, 1, "div", [
                    ["style", "text-align:center;"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](6, 0, null, null, 0, "img", [
                    ["height", "100"],
                    ["src", "../../../../assets/img/sakti_pusing.svg"],
                    ["width", "100"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](7, 0, null, null, 1, "p", [], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, [" Sehubungan dengan penerapan Single Sign On (SSO) SAKTI berupa login menggunakan NIK, Anda perlu mengonfirmasi kesesuaian data nama dan NIK user SAKTI Anda dengan KTP. Silakan perbaiki apabila terdapat ketidaksesuaian. "])), (l()(), t["\u0275eld"](9, 0, null, 1, 2, "div", [
                    ["class", "p-grid p-justify-center p-align-center"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](10, 0, null, null, 1, "button", [
                    ["class", "ui-button-primary"],
                    ["label", "Cek Sekarang"],
                    ["pButton", ""]
                ], null, [
                    [null, "click"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "click" === n && (t = !1 !== i.pemutakhiranMandiri() && t);
                    return t
                }), null, null)), t["\u0275did"](11, 4341760, null, 0, p.ButtonDirective, [t.ElementRef], {
                    label: [0, "label"]
                }, null)], (function(l, n) {
                    l(n, 1, 0, !n.component.isConfirmed, "Yth. Pengguna SAKTI", "false", "true", !0, !1, "400");
                    l(n, 11, 0, "Cek Sekarang")
                }), null)
            }

            function $(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "div", [
                    ["class", "red-badge ui-sm-12"],
                    ["style", "margin-right:10px;margin-bottom: 5px;"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, ["URGENT"]))], null, null)
            }

            function z(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [
                    ["class", "ui-sm-12"],
                    ["style", "margin-right:10px;font-size:15px;margin-bottom: 5px"]
                ], null, null, null, null, null)), t["\u0275did"](1, 278528, null, 0, i.NgClass, [t.IterableDiffers, t.KeyValueDiffers, t.ElementRef, t.Renderer2], {
                    klass: [0, "klass"],
                    ngClass: [1, "ngClass"]
                }, null), (l()(), t["\u0275ted"](2, null, ["", ""]))], (function(l, n) {
                    var e = n.component;
                    l(n, 1, 0, "ui-sm-12", "ISSUE" == e.dsBssn ? "green-badge" : "NOT_REGISTERED" == e.dsBssn ? "red-badge" : "yellow-badge")
                }), (function(l, n) {
                    l(n, 2, 0, n.component.statusDsBssn)
                }))
            }

            function H(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [
                    ["class", "ui-sm-12"],
                    ["style", "margin-right:10px;font-size:15px;margin-bottom: 5px;cursor:pointer;"]
                ], null, [
                    [null, "click"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "click" === n && (t = !1 !== i.showStatusSertifikat() && t);
                    return t
                }), null, null)), t["\u0275did"](1, 278528, null, 0, i.NgClass, [t.IterableDiffers, t.KeyValueDiffers, t.ElementRef, t.Renderer2], {
                    klass: [0, "klass"],
                    ngClass: [1, "ngClass"]
                }, null), (l()(), t["\u0275ted"](2, null, ["", ""]))], (function(l, n) {
                    var e = n.component;
                    l(n, 1, 0, "ui-sm-12", "NO_CERTIFICATE" == e.jenisSertifikat ? "red-badge" : "DISPENSASI" == e.jenisSertifikat ? "yellow-badge" : e.daysExpiredSertifikat < 90 ? "red-badge" : e.daysExpiredSertifikat < 180 ? "yellow-badge" : "green-badge")
                }), (function(l, n) {
                    l(n, 2, 0, n.component.statusSimaspaten)
                }))
            }

            function q(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "div", [
                    ["class", "yellow-badge ui-sm-12"],
                    ["style", "margin-right:10px;font-size:15px;margin-bottom: 5px"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, [" Segera lakukan pendaftaran sertifikasi pejabat perbendaharaan! "]))], null, null)
            }

            function J(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [
                    ["class", "blue-badge ui-sm-12"],
                    ["style", "margin-right:10px;font-size:15px;margin-bottom: 5px"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, ["Berlaku sampai : ", ""])), t["\u0275ppd"](2, 2)], null, (function(l, n) {
                    var e = n.component,
                        i = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent.parent.parent, 0), e.expiredSertifikat, "dd MMMM yyyy"));
                    l(n, 1, 0, i)
                }))
            }

            function Z(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "span", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, ["Sertifikat akan expired dalam ", " hari. Segera lakukan perpanjangan!"]))], null, (function(l, n) {
                    l(n, 1, 0, n.component.daysExpiredSertifikat)
                }))
            }

            function Y(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "span", [], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, ["Sertifikat Anda kedaluwarsa. Silakan ajukan permohonan sertifikat baru!"]))], null, null)
            }

            function Q(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 6, "div", [
                    ["class", "ui-sm-12"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](1, 0, null, null, 5, "div", [
                    ["class", "ui-sm-12"],
                    ["style", "margin-right:10px;font-size:15px;margin-bottom: 5px"]
                ], null, null, null, null, null)), t["\u0275did"](2, 278528, null, 0, i.NgClass, [t.IterableDiffers, t.KeyValueDiffers, t.ElementRef, t.Renderer2], {
                    klass: [0, "klass"],
                    ngClass: [1, "ngClass"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Z)), t["\u0275did"](4, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Y)), t["\u0275did"](6, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 2, 0, "ui-sm-12", e.daysExpiredSertifikat < 90 ? "red-badge" : "yellow-badge"), l(n, 4, 0, e.daysExpiredSertifikat >= 0), l(n, 6, 0, e.daysExpiredSertifikat < 0)
                }), null)
            }

            function X(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [
                    ["class", "blue-badge ui-sm-12"],
                    ["style", "margin-right:10px;font-size:15px;margin-bottom: 5px"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, ["Berlaku sampai : ", ""])), t["\u0275ppd"](2, 2)], null, (function(l, n) {
                    var e = n.component,
                        i = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent.parent.parent, 0), e.tglDaluarsaBssn, "dd MMMM yyyy"));
                    l(n, 1, 0, i)
                }))
            }

            function ll(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [
                    ["class", "ui-sm-12"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](1, 0, null, null, 1, "div", [
                    ["class", "red-badge ui-sm-12"],
                    ["style", "margin-right:10px;font-size:15px;margin-bottom: 5px"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](2, null, ["DS akan expired dalam ", " hari. Lakukan perbaharuan di Portal BSrE BSSN!"]))], null, (function(l, n) {
                    l(n, 2, 0, n.component.daysExpiredDs)
                }))
            }

            function nl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "span", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, ["Terakhir diupdate : ", ""])), t["\u0275ppd"](2, 2)], null, (function(l, n) {
                    var e = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent.parent.parent.parent, 0), n.parent.parent.context.$implicit.lastUpdate, "EEEE, dd MMMM yyyy, 'Jam' HH:mm 'WIB'"));
                    l(n, 1, 0, e)
                }))
            }

            function el(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 6, "p", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " dokumen | "])), (l()(), t["\u0275eld"](2, 0, null, null, 1, "a", [
                    ["href", "javascript:"],
                    ["style", "color:red;"]
                ], null, [
                    [null, "click"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "click" === n && (t = !1 !== i.showToDoLists(l.parent.context.$implicit) && t);
                    return t
                }), null, null)), (l()(), t["\u0275ted"](-1, null, ["Lihat data selengkapnya"])), (l()(), t["\u0275eld"](4, 0, null, null, 0, "br", [], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, nl)), t["\u0275did"](6, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    l(n, 6, 0, n.parent.context.$implicit.lastUpdate)
                }), (function(l, n) {
                    l(n, 1, 0, n.parent.context.$implicit.jumlah)
                }))
            }

            function tl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 30, "div", [
                    ["class", "ui-g"],
                    ["style", "border-bottom: 1px solid #d9d9d9"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](1, 0, null, null, 29, "div", [
                    ["class", "ui-g-12 ui-md-12"],
                    ["style", "text-align:left"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](2, 0, null, null, 26, "h3", [], null, null, null, null, null)), (l()(), t["\u0275eld"](3, 0, null, null, 25, "span", [
                    ["class", "wrapper-badge ui-g"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](4, 0, null, null, 20, "div", [
                    ["class", "ui-sm-12"]
                ], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, $)), t["\u0275did"](6, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](7, 0, null, null, 4, "div", [
                    ["class", "modul-badge ui-sm-12"],
                    ["style", "margin-right:10px;margin-bottom: 5px"]
                ], null, null, null, null, null)), t["\u0275did"](8, 278528, null, 0, i.NgStyle, [t.KeyValueDiffers, t.ElementRef, t.Renderer2], {
                    ngStyle: [0, "ngStyle"]
                }, null), t["\u0275pod"](9, {
                    "font-size": 0
                }), t["\u0275pod"](10, {
                    "font-size": 0
                }), (l()(), t["\u0275ted"](11, null, [" ", ""])), (l()(), t["\u0275eld"](12, 0, null, null, 2, "a", [
                    ["href", "javascript:"]
                ], null, [
                    [null, "click"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "click" === n && (t = !1 !== i.showStatusDs() && t);
                    return t
                }), null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, z)), t["\u0275did"](14, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, H)), t["\u0275did"](16, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, q)), t["\u0275did"](18, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, J)), t["\u0275did"](20, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Q)), t["\u0275did"](22, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, X)), t["\u0275did"](24, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, ll)), t["\u0275did"](26, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](27, 0, null, null, 1, "div", [
                    ["class", "ui-sm-12"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](28, null, [" ", " "])), (l()(), t["\u0275and"](16777216, null, null, 1, null, el)), t["\u0275did"](30, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 6, 0, "STATUS DIGITAL SIGNATURE" !== n.context.$implicit.modul && "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN" !== n.context.$implicit.modul);
                    var t = "STATUS DIGITAL SIGNATURE" == n.context.$implicit.modul || "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN" == n.context.$implicit.modul ? l(n, 9, 0, "15px") : l(n, 10, 0, "9px");
                    l(n, 8, 0, t), l(n, 14, 0, "STATUS DIGITAL SIGNATURE" == n.context.$implicit.modul), l(n, 16, 0, "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN" == n.context.$implicit.modul), l(n, 18, 0, "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN" == n.context.$implicit.modul && "DISPENSASI" == e.jenisSertifikat), l(n, 20, 0, "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN" == n.context.$implicit.modul && e.expiredSertifikat), l(n, 22, 0, "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN" == n.context.$implicit.modul && e.expiredSertifikat && e.daysExpiredSertifikat < 180 && "DISPENSASI" != e.jenisSertifikat), l(n, 24, 0, "STATUS DIGITAL SIGNATURE" == n.context.$implicit.modul && e.tglDaluarsaBssn), l(n, 26, 0, e.expiredSoon && "STATUS DIGITAL SIGNATURE" == n.context.$implicit.modul), l(n, 30, 0, "STATUS DIGITAL SIGNATURE" !== n.context.$implicit.modul && "STATUS SERTIFIKAT PEJABAT PERBENDAHARAAN" !== n.context.$implicit.modul)
                }), (function(l, n) {
                    var e = n.context.$implicit.modul.toUpperCase();
                    l(n, 11, 0, e), l(n, 28, 0, n.context.$implicit.judul)
                }))
            }

            function il(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 19, "p-dataView", [], null, null, null, c.b, c.a)), t["\u0275did"](1, 1163264, null, 3, f.DataView, [t.ElementRef], {
                    paginator: [0, "paginator"],
                    rows: [1, "rows"],
                    emptyMessage: [2, "emptyMessage"],
                    loading: [3, "loading"],
                    value: [4, "value"]
                }, null), t["\u0275qud"](335544320, 3, {
                    header: 0
                }), t["\u0275qud"](335544320, 4, {
                    footer: 0
                }), t["\u0275qud"](603979776, 5, {
                    templates: 1
                }), (l()(), t["\u0275eld"](5, 0, null, 0, 12, "p-header", [], null, null, null, g.d, g.b)), t["\u0275did"](6, 49152, [
                    [3, 4]
                ], 0, m.Header, [], null, null), (l()(), t["\u0275eld"](7, 0, null, 0, 10, "div", [
                    ["class", "ui-helper-clearfix"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](8, 0, null, null, 9, "div", [
                    ["class", "p-grid p-justify-between p-align-center"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](9, 0, null, null, 3, "div", [], null, null, null, null, null)), (l()(), t["\u0275eld"](10, 0, null, null, 0, "i", [
                    ["class", "fa fa-fw fa-bell"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](11, 0, null, null, 1, "span", [
                    ["class", "ui-panel-title"],
                    ["style", "font-size:16px;display:inline-block;margin-top:2px"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, ["To Do Lists"])), (l()(), t["\u0275eld"](13, 0, null, null, 4, "p-dropdown", [
                    ["placeholder", "Semua"]
                ], [
                    [2, "ui-inputwrapper-filled", null],
                    [2, "ui-inputwrapper-focus", null]
                ], [
                    [null, "onChange"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "onChange" === n && (t = !1 !== i.onToDoChange(e) && t);
                    return t
                }), h.b, h.a)), t["\u0275prd"](5120, null, v.NG_VALUE_ACCESSOR, (function(l) {
                    return [l]
                }), [b.Dropdown]), t["\u0275did"](15, 13877248, null, 1, b.Dropdown, [t.ElementRef, t.Renderer2, t.ChangeDetectorRef, t.NgZone], {
                    style: [0, "style"],
                    placeholder: [1, "placeholder"],
                    options: [2, "options"]
                }, {
                    onChange: "onChange"
                }), t["\u0275qud"](603979776, 6, {
                    templates: 1
                }), t["\u0275pod"](17, {
                    "min-width": 0
                }), (l()(), t["\u0275and"](0, null, null, 1, null, tl)), t["\u0275did"](19, 16384, [
                    [5, 4]
                ], 0, m.PrimeTemplate, [t.TemplateRef], {
                    name: [0, "name"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 1, 0, !0, 5, e.emptyMessage, e.loading, e.items);
                    var t = l(n, 17, 0, "140px");
                    l(n, 15, 0, t, "Semua", e.todoOptions);
                    l(n, 19, 0, "listItem")
                }), (function(l, n) {
                    l(n, 13, 0, t["\u0275nov"](n, 15).filled, t["\u0275nov"](n, 15).focused)
                }))
            }

            function al(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "div", [
                    ["class", "empty-page"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](1, 0, null, null, 0, "div", [
                    ["class", "empty-todo"]
                ], null, null, null, null, null))], null, null)
            }

            function ul(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 4, "div", [], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, il)), t["\u0275did"](2, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, al)), t["\u0275did"](4, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 2, 0, e.hasTodo), l(n, 4, 0, !e.hasTodo)
                }), null)
            }

            function ol(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 0, "img", [
                    ["class", "sakti-dashboard"],
                    ["src", "../../../../assets/img/sakti_krisna_logo.png"]
                ], null, null, null, null, null))], null, null)
            }

            function rl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 0, "img", [
                    ["class", "sakti-dashboard"],
                    ["src", "../../../../assets/img/pandusakti_krisna_logo.png"]
                ], null, null, null, null, null))], null, null)
            }

            function sl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "button", [
                    ["pButton", ""],
                    ["style", "font-size: 16px"]
                ], null, [
                    [null, "click"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "click" === n && (t = !1 !== i.showStatusDs() && t);
                    return t
                }), null, null)), t["\u0275did"](1, 278528, null, 0, i.NgClass, [t.IterableDiffers, t.KeyValueDiffers, t.ElementRef, t.Renderer2], {
                    ngClass: [0, "ngClass"]
                }, null), t["\u0275did"](2, 4341760, null, 0, p.ButtonDirective, [t.ElementRef], {
                    label: [0, "label"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 1, 0, "ISSUE" == e.dsBssn ? "ui-button-success" : "NOT_REGISTERED" == e.dsBssn ? "ui-button-danger" : "ui-button-warning"), l(n, 2, 0, t["\u0275inlineInterpolate"](1, "Status DS BSSN : ", e.statusDsBssn, ""))
                }), null)
            }

            function dl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 12, "div", [
                    ["class", "background-dashboard renja"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](1, 0, null, null, 1, "div", [
                    ["style", "text-align: left"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](2, 0, null, null, 0, "img", [
                    ["src", "../../assets/img/ribbon.jpg"],
                    ["width", "15%"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](3, 0, null, null, 9, "div", [
                    ["class", "p-grid p-dir-col logo-dashboard"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](4, 0, null, null, 1, "h2", [
                    ["class", "selamat-datang"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, ["Selamat datang di Aplikasi"])), (l()(), t["\u0275and"](16777216, null, null, 1, null, ol)), t["\u0275did"](7, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, rl)), t["\u0275did"](9, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](10, 0, null, null, 2, "div", [
                    ["class", "ui-g-4 ui-md-4 ui-sm-12 status-ds"]
                ], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, sl)), t["\u0275did"](12, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 7, 0, !e.isPandu), l(n, 9, 0, e.isPandu), l(n, 12, 0, e.isDsBssn)
                }), null)
            }

            function pl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "li", [
                    ["class", "notconfirm"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](1, 0, null, null, 1, "span", [], null, null, null, null, null)), (l()(), t["\u0275ted"](2, null, [" ", " "]))], null, (function(l, n) {
                    l(n, 2, 0, n.context.$implicit)
                }))
            }

            function cl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 7, "p-dialog", [
                    ["modal", "true"]
                ], null, [
                    [null, "visibleChange"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "visibleChange" === n && (t = !1 !== (i.dialogNotConfirm = e) && t);
                    return t
                }), s.b, s.a)), t["\u0275did"](1, 180224, null, 2, d.Dialog, [t.ElementRef, t.Renderer2, t.NgZone], {
                    visible: [0, "visible"],
                    header: [1, "header"],
                    contentStyle: [2, "contentStyle"],
                    modal: [3, "modal"]
                }, {
                    visibleChange: "visibleChange"
                }), t["\u0275qud"](603979776, 7, {
                    headerFacet: 1
                }), t["\u0275qud"](603979776, 8, {
                    footerFacet: 1
                }), t["\u0275pod"](4, {
                    "max-height": 0
                }), (l()(), t["\u0275eld"](5, 0, null, 1, 2, "ol", [], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, pl)), t["\u0275did"](7, 278528, null, 0, i.NgForOf, [t.ViewContainerRef, t.TemplateRef, t.IterableDiffers], {
                    ngForOf: [0, "ngForOf"]
                }, null)], (function(l, n) {
                    var e = n.component,
                        i = e.dialogNotConfirm,
                        a = t["\u0275inlineInterpolate"](1, "List Pengguna Satker ", e.satkerKode, " yang Belum Melakukan Konfirmasi NIK"),
                        u = l(n, 4, 0, "250px");
                    l(n, 1, 0, i, a, u, "true"), l(n, 7, 0, e.notConfirmed)
                }), null)
            }

            function fl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "strong", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, ["Sertifikat Anda akan berakhir dalam ", " hari"]))], null, (function(l, n) {
                    l(n, 1, 0, n.component.daysExpiredSertifikat)
                }))
            }

            function gl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "strong", [], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, ["Sertifikat Anda telah kedaluwarsa"]))], null, null)
            }

            function ml(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 5, "p", [], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, [" Segera ajukan usulan perpanjangan melalui SIMASPATEN maksimal tanggal "])), (l()(), t["\u0275eld"](2, 0, null, null, 2, "b", [], null, null, null, null, null)), (l()(), t["\u0275ted"](3, null, ["", ""])), t["\u0275ppd"](4, 2), (l()(), t["\u0275ted"](-1, null, [". "]))], null, (function(l, n) {
                    var e = n.component,
                        i = t["\u0275unv"](n, 3, 0, l(n, 4, 0, t["\u0275nov"](n.parent, 0), e.deadlineExtension, "dd MMMM yyyy"));
                    l(n, 3, 0, i)
                }))
            }

            function hl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "p", [], null, null, null, null, null)), (l()(), t["\u0275ted"](-1, null, [" Silakan ajukan pendaftaran sertifikat baru "]))], null, null)
            }

            function vl(l) {
                return t["\u0275vid"](0, [t["\u0275pid"](0, i.DatePipe, [t.LOCALE_ID]), (l()(), t["\u0275eld"](1, 0, null, null, 33, "spm-stack-form", [], null, null, null, I.b, I.a)), t["\u0275did"](2, 49152, null, 0, k.a, [S.ActivatedRoute], null, null), (l()(), t["\u0275and"](16777216, null, 0, 1, null, G)), t["\u0275did"](4, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](5, 0, null, 0, 5, "div", [
                    ["class", "p-grid p-dir-col"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](6, 0, null, null, 4, "div", [
                    ["class", "p-col"]
                ], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, ul)), t["\u0275did"](8, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, dl)), t["\u0275did"](10, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, 0, 1, null, cl)), t["\u0275did"](12, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](13, 0, null, 0, 21, "p-dialog", [
                    ["header", "\u26a0\ufe0f Peringatan: Sertifikat Pejabat Akan Kedaluwarsa"],
                    ["modal", "true"]
                ], null, [
                    [null, "visibleChange"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "visibleChange" === n && (t = !1 !== (i.showNotifikasiExpired = e) && t);
                    return t
                }), s.b, s.a)), t["\u0275did"](14, 180224, null, 2, d.Dialog, [t.ElementRef, t.Renderer2, t.NgZone], {
                    visible: [0, "visible"],
                    header: [1, "header"],
                    draggable: [2, "draggable"],
                    modal: [3, "modal"],
                    closeOnEscape: [4, "closeOnEscape"],
                    closable: [5, "closable"],
                    style: [6, "style"]
                }, {
                    visibleChange: "visibleChange"
                }), t["\u0275qud"](603979776, 9, {
                    headerFacet: 1
                }), t["\u0275qud"](603979776, 10, {
                    footerFacet: 1
                }), t["\u0275pod"](17, {
                    width: 0,
                    "max-height": 1
                }), (l()(), t["\u0275eld"](18, 0, null, 1, 7, "div", [
                    ["style", "background-color: #ffcdcd; border-left: 4px solid #ff0707; padding: 12px; margin-bottom: 15px;"]
                ], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, fl)), t["\u0275did"](20, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, gl)), t["\u0275did"](22, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](23, 0, null, null, 0, "br", [], null, null, null, null, null)), (l()(), t["\u0275ted"](24, null, [" Berlaku sampai: ", " "])), t["\u0275ppd"](25, 2), (l()(), t["\u0275and"](16777216, null, 1, 1, null, ml)), t["\u0275did"](27, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, 1, 1, null, hl)), t["\u0275did"](29, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](30, 0, null, 2, 4, "p-footer", [], null, null, null, g.c, g.a)), t["\u0275did"](31, 49152, [
                    [10, 4]
                ], 0, m.Footer, [], null, null), (l()(), t["\u0275eld"](32, 0, null, 0, 2, "div", [
                    ["style", "text-align: right;"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](33, 0, null, null, 1, "button", [
                    ["class", "ui-button-primary"],
                    ["icon", "pi pi-times"],
                    ["label", "Tutup"],
                    ["pButton", ""],
                    ["type", "button"]
                ], null, [
                    [null, "click"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "click" === n && (t = !1 !== i.closeNotifikasiExpired() && t);
                    return t
                }), null, null)), t["\u0275did"](34, 4341760, null, 0, p.ButtonDirective, [t.ElementRef], {
                    label: [0, "label"],
                    icon: [1, "icon"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 4, 0, e.konfirmNIK), l(n, 8, 0, e.isSatker), l(n, 10, 0, !e.isSatker), l(n, 12, 0, e.dialogNotConfirm);
                    var t = e.showNotifikasiExpired,
                        i = l(n, 17, 0, "400px", "600px");
                    l(n, 14, 0, t, "\u26a0\ufe0f Peringatan: Sertifikat Pejabat Akan Kedaluwarsa", !1, "true", !0, !1, i), l(n, 20, 0, e.daysExpiredSertifikat >= 0), l(n, 22, 0, e.daysExpiredSertifikat < 0), l(n, 27, 0, e.daysExpiredSertifikat >= 45), l(n, 29, 0, e.daysExpiredSertifikat < 45);
                    l(n, 34, 0, "Tutup", "pi pi-times")
                }), (function(l, n) {
                    var e = n.component,
                        i = t["\u0275unv"](n, 24, 0, l(n, 25, 0, t["\u0275nov"](n, 0), e.expiredSertifikat, "dd MMMM yyyy"));
                    l(n, 24, 0, i)
                }))
            }
            var bl = t["\u0275ccf"]("app-dashboard-main", K, (function(l) {
                    return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "app-dashboard-main", [], null, null, null, vl, F)), t["\u0275did"](1, 114688, null, 0, K, [S.Router, R.a, y.a, P.a, x.a, S.ActivatedRoute, L, i.DatePipe, j.a, B.a, V.ConfirmationService, W.MessageService, O.a], null, null)], (function(l, n) {
                        l(n, 1, 0)
                    }), null)
                }), {}, {}, []),
                Il = e("Fa87"),
                kl = e("Czxz"),
                Sl = e("qtlX"),
                Tl = e("fBTL"),
                Al = e("RXyF"),
                Rl = function() {
                    function l(l, n, e, t) {
                        this.router = l, this.activatedRoute = n, this.location = e, this.toDoListService = t, this.totalRowCount = 0, this.dataLists = [], this.dataSource = [], this.cols = [], this.loading = !0, this.hasWidth = !1, this.router.getCurrentNavigation().extras.state ? (this.entity = history.state.data.data, this.title = history.state.data.data.judul, this.kodeSatker = history.state.kodeSatker, this.thang = history.state.thang) : this.exit()
                    }
                    return l.prototype.ngOnInit = function() {
                        return T.b(this, void 0, void 0, (function() {
                            return T.e(this, (function(l) {
                                return this.entity && (this.loading = !0), [2]
                            }))
                        }))
                    }, l.prototype.populateList = function() {
                        return T.b(this, void 0, void 0, (function() {
                            var l = this;
                            return T.e(this, (function(n) {
                                switch (n.label) {
                                    case 0:
                                        return [4, this.toDoListService.getDetailTodo(this.kodeSatker, this.thang, this.entity.namaTabel).toPromise().then((function(n) {
                                            n.object.columnMaps.length > 0 ? (l.cols = n.object.columnMaps, l.hasWidth = !0) : l.cols = n.object.columns, n.status && (l.dataSource = n.object.datas, l.totalRowCount = n.object.datas.length)
                                        }))];
                                    case 1:
                                        return n.sent(), [2]
                                }
                            }))
                        }))
                    }, l.prototype.onLazyLoad = function(l) {
                        return T.b(this, void 0, void 0, (function() {
                            var n, e = this;
                            return T.e(this, (function(t) {
                                switch (t.label) {
                                    case 0:
                                        return this.loading = !0, [4, this.populateList()];
                                    case 1:
                                        return t.sent(), this.dataSource && (null !== l.globalFilter ? (n = this.dataSource.filter((function(n) {
                                            return e.filterGlobal(n, l.globalFilter)
                                        })), this.dataLists = n.slice(l.first, l.first + l.rows), this.totalRowCount = n.length) : (this.dataLists = this.dataSource.slice(l.first, l.first + l.rows), this.totalRowCount = this.dataSource.length), this.loading = !1), [2]
                                }
                            }))
                        }))
                    }, l.prototype.filterGlobal = function(l, n) {
                        for (var e = 0; e < this.cols.length; e++) {
                            var t = this.cols[e];
                            if (null != l[t])
                                if (l[t].toString().toLowerCase().includes(n.toLowerCase())) return !0
                        }
                    }, l.prototype.exit = function() {
                        this.location.back()
                    }, l
                }(),
                yl = [
                    ["td[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{word-wrap:break-word;white-space:normal}"]
                ],
                Pl = t["\u0275crt"]({
                    encapsulation: 0,
                    styles: yl,
                    data: {}
                });

            function xl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "span", [
                    ["style", "color:red;"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, ["Terakhir diupdate : ", ""])), t["\u0275ppd"](2, 2)], null, (function(l, n) {
                    var e = n.component,
                        i = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent, 0), e.entity.lastUpdate, "EEEE, dd MMMM yyyy, 'Jam' HH:mm 'WIB'"));
                    l(n, 1, 0, i)
                }))
            }

            function Ml(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 6, "div", [
                    ["class", "p-grid p-justify-between"],
                    ["style", "align-content: center;"]
                ], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, xl)), t["\u0275did"](2, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275eld"](3, 0, null, null, 3, "div", [], null, null, null, null, null)), (l()(), t["\u0275eld"](4, 0, null, null, 0, "i", [
                    ["class", "fa fa-search"],
                    ["style", "margin: 4px 4px 0 0"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](5, 0, null, null, 1, "input", [
                    ["pInputText", ""],
                    ["placeholder", "Pencarian"],
                    ["size", "50"],
                    ["style", "width: auto"],
                    ["type", "text"]
                ], [
                    [2, "ui-inputtext", null],
                    [2, "ui-corner-all", null],
                    [2, "ui-state-default", null],
                    [2, "ui-widget", null],
                    [2, "ui-state-filled", null]
                ], [
                    [null, "input"]
                ], (function(l, n, e) {
                    var i = !0;
                    "input" === n && (i = !1 !== t["\u0275nov"](l, 6).onInput(e) && i);
                    "input" === n && (i = !1 !== t["\u0275nov"](l.parent, 14).filterGlobal(e.target.value, "contains") && i);
                    return i
                }), null, null)), t["\u0275did"](6, 278528, null, 0, Il.InputText, [t.ElementRef, [2, v.NgModel]], null, null)], (function(l, n) {
                    l(n, 2, 0, n.component.entity.lastUpdate), l(n, 6, 0)
                }), (function(l, n) {
                    l(n, 5, 0, !0, !0, !0, !0, t["\u0275nov"](n, 6).filled)
                }))
            }

            function El(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "th", [], [
                    [8, "width", 0]
                ], null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "]))], null, (function(l, n) {
                    l(n, 0, 0, n.context.$implicit.width), l(n, 1, 0, n.context.$implicit.field)
                }))
            }

            function Nl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, null, null, null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, El)), t["\u0275did"](2, 278528, null, 0, i.NgForOf, [t.ViewContainerRef, t.TemplateRef, t.IterableDiffers], {
                    ngForOf: [0, "ngForOf"]
                }, null), (l()(), t["\u0275and"](0, null, null, 0))], (function(l, n) {
                    l(n, 2, 0, n.parent.context.$implicit)
                }), null)
            }

            function Cl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "th", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "]))], null, (function(l, n) {
                    l(n, 1, 0, n.context.$implicit)
                }))
            }

            function wl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, null, null, null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, Cl)), t["\u0275did"](2, 278528, null, 0, i.NgForOf, [t.ViewContainerRef, t.TemplateRef, t.IterableDiffers], {
                    ngForOf: [0, "ngForOf"]
                }, null), (l()(), t["\u0275and"](0, null, null, 0))], (function(l, n) {
                    l(n, 2, 0, n.parent.context.$implicit)
                }), null)
            }

            function Dl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 4, "tr", [], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, Nl)), t["\u0275did"](2, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, wl)), t["\u0275did"](4, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 2, 0, e.hasWidth), l(n, 4, 0, !e.hasWidth)
                }), null)
            }

            function _l(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "])), t["\u0275ppd"](2, 2)], null, (function(l, n) {
                    var e = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent.parent.parent, 0), n.parent.parent.parent.context.$implicit[n.parent.context.$implicit.field], "dd MMM yyyy"));
                    l(n, 1, 0, e)
                }))
            }

            function Ll(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [
                    ["style", "text-align:center;"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "])), t["\u0275ppd"](2, 1)], null, (function(l, n) {
                    var e = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent.parent.parent, 1), n.parent.parent.parent.context.$implicit[n.parent.context.$implicit.field]));
                    l(n, 1, 0, e)
                }))
            }

            function jl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "div", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "]))], null, (function(l, n) {
                    l(n, 1, 0, n.parent.parent.parent.context.$implicit[n.parent.context.$implicit.field])
                }))
            }

            function Bl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 6, "td", [], [
                    [8, "width", 0]
                ], null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, _l)), t["\u0275did"](2, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Ll)), t["\u0275did"](4, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, jl)), t["\u0275did"](6, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.context.$implicit.field.includes("TANGGAL");
                    l(n, 2, 0, e);
                    var t = n.context.$implicit.field.includes("NILAI");
                    l(n, 4, 0, t);
                    var i = !n.context.$implicit.field.includes("TANGGAL") && !n.context.$implicit.field.includes("NILAI");
                    l(n, 6, 0, i)
                }), (function(l, n) {
                    l(n, 0, 0, n.context.$implicit.width)
                }))
            }

            function Ol(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, null, null, null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, Bl)), t["\u0275did"](2, 278528, null, 0, i.NgForOf, [t.ViewContainerRef, t.TemplateRef, t.IterableDiffers], {
                    ngForOf: [0, "ngForOf"]
                }, null), (l()(), t["\u0275and"](0, null, null, 0))], (function(l, n) {
                    l(n, 2, 0, n.parent.context.columns)
                }), null)
            }

            function Kl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "])), t["\u0275ppd"](2, 2)], null, (function(l, n) {
                    var e = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent.parent.parent, 0), n.parent.parent.parent.context.$implicit[n.parent.context.$implicit], "dd MMM yyyy"));
                    l(n, 1, 0, e)
                }))
            }

            function Vl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "div", [
                    ["style", "text-align:center;"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "])), t["\u0275ppd"](2, 1)], null, (function(l, n) {
                    var e = t["\u0275unv"](n, 1, 0, l(n, 2, 0, t["\u0275nov"](n.parent.parent.parent.parent, 1), n.parent.parent.parent.context.$implicit[n.parent.context.$implicit]));
                    l(n, 1, 0, e)
                }))
            }

            function Wl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "div", [], null, null, null, null, null)), (l()(), t["\u0275ted"](1, null, [" ", " "]))], null, (function(l, n) {
                    l(n, 1, 0, n.parent.parent.parent.context.$implicit[n.parent.context.$implicit])
                }))
            }

            function Ul(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 6, "td", [], null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, Kl)), t["\u0275did"](2, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Vl)), t["\u0275did"](4, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Wl)), t["\u0275did"](6, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.context.$implicit.includes("TANGGAL");
                    l(n, 2, 0, e);
                    var t = n.context.$implicit.includes("NILAI");
                    l(n, 4, 0, t);
                    var i = !n.context.$implicit.includes("TANGGAL") && !n.context.$implicit.includes("NILAI");
                    l(n, 6, 0, i)
                }), null)
            }

            function Fl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, null, null, null, null, null, null, null)), (l()(), t["\u0275and"](16777216, null, null, 1, null, Ul)), t["\u0275did"](2, 278528, null, 0, i.NgForOf, [t.ViewContainerRef, t.TemplateRef, t.IterableDiffers], {
                    ngForOf: [0, "ngForOf"]
                }, null), (l()(), t["\u0275and"](0, null, null, 0))], (function(l, n) {
                    l(n, 2, 0, n.parent.context.columns)
                }), null)
            }

            function Gl(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 5, "tr", [
                    ["style", "height: 40px"]
                ], [
                    [2, "ui-selectable-row", null],
                    [2, "ui-state-highlight", null],
                    [1, "tabindex", 0]
                ], [
                    [null, "click"],
                    [null, "touchend"],
                    [null, "keydown"]
                ], (function(l, n, e) {
                    var i = !0;
                    "click" === n && (i = !1 !== t["\u0275nov"](l, 1).onClick(e) && i);
                    "touchend" === n && (i = !1 !== t["\u0275nov"](l, 1).onTouchEnd(e) && i);
                    "keydown" === n && (i = !1 !== t["\u0275nov"](l, 1).onKeyDown(e) && i);
                    return i
                }), null, null)), t["\u0275did"](1, 212992, null, 0, kl.SelectableRow, [kl.Table, kl.TableService], {
                    data: [0, "data"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Ol)), t["\u0275did"](3, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null), (l()(), t["\u0275and"](16777216, null, null, 1, null, Fl)), t["\u0275did"](5, 16384, null, 0, i.NgIf, [t.ViewContainerRef, t.TemplateRef], {
                    ngIf: [0, "ngIf"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 1, 0, n.context.$implicit), l(n, 3, 0, e.hasWidth), l(n, 5, 0, !e.hasWidth)
                }), (function(l, n) {
                    l(n, 0, 0, t["\u0275nov"](n, 1).isEnabled(), t["\u0275nov"](n, 1).selected, t["\u0275nov"](n, 1).isEnabled() ? 0 : void 0)
                }))
            }

            function $l(l) {
                return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 2, "tr", [], null, null, null, null, null)), (l()(), t["\u0275eld"](1, 0, null, null, 1, "td", [], [
                    [1, "colspan", 0]
                ], null, null, null, null)), (l()(), t["\u0275ted"](-1, null, ["Data Kosong"]))], null, (function(l, n) {
                    l(n, 1, 0, n.context.$implicit.length)
                }))
            }

            function zl(l) {
                return t["\u0275vid"](0, [t["\u0275pid"](0, i.DatePipe, [t.LOCALE_ID]), t["\u0275pid"](0, i.DecimalPipe, [t.LOCALE_ID]), (l()(), t["\u0275eld"](2, 0, null, null, 22, "p-panel", [], null, null, null, Sl.b, Sl.a)), t["\u0275did"](3, 49152, null, 1, Tl.Panel, [t.ElementRef], null, null), t["\u0275qud"](335544320, 1, {
                    footerFacet: 0
                }), (l()(), t["\u0275eld"](5, 0, null, 0, 6, "p-header", [], null, null, null, g.d, g.b)), t["\u0275did"](6, 49152, null, 0, m.Header, [], null, null), (l()(), t["\u0275eld"](7, 0, null, 0, 4, "div", [
                    ["class", "ui-helper-clearfix"]
                ], null, null, null, null, null)), (l()(), t["\u0275eld"](8, 0, null, null, 1, "span", [
                    ["class", "ui-panel-title"],
                    ["style", "font-size: 16px; display: inline-block; margin-top: 2px"]
                ], null, null, null, null, null)), (l()(), t["\u0275ted"](9, null, ["", ""])), (l()(), t["\u0275eld"](10, 0, null, null, 1, "button", [
                    ["label", "Kembali"],
                    ["pButton", ""],
                    ["style", "float: right"]
                ], null, [
                    [null, "click"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "click" === n && (t = !1 !== i.exit() && t);
                    return t
                }), null, null)), t["\u0275did"](11, 4341760, null, 0, p.ButtonDirective, [t.ElementRef], {
                    label: [0, "label"]
                }, null), (l()(), t["\u0275eld"](12, 0, null, 1, 12, "p-table", [], null, [
                    [null, "onLazyLoad"]
                ], (function(l, n, e) {
                    var t = !0,
                        i = l.component;
                    "onLazyLoad" === n && (t = !1 !== i.onLazyLoad(e) && t);
                    return t
                }), Al.j, Al.c)), t["\u0275prd"](512, null, kl.TableService, kl.TableService, []), t["\u0275did"](14, 5488640, [
                    ["dt", 4]
                ], 1, kl.Table, [t.ElementRef, t.NgZone, kl.TableService, t.ChangeDetectorRef], {
                    paginator: [0, "paginator"],
                    rows: [1, "rows"],
                    rowsPerPageOptions: [2, "rowsPerPageOptions"],
                    lazy: [3, "lazy"],
                    globalFilterFields: [4, "globalFilterFields"],
                    scrollable: [5, "scrollable"],
                    resizableColumns: [6, "resizableColumns"],
                    loading: [7, "loading"],
                    autoLayout: [8, "autoLayout"],
                    value: [9, "value"],
                    columns: [10, "columns"],
                    totalRecords: [11, "totalRecords"]
                }, {
                    onLazyLoad: "onLazyLoad"
                }), t["\u0275qud"](603979776, 2, {
                    templates: 1
                }), t["\u0275pad"](16, 3), (l()(), t["\u0275and"](0, null, null, 1, null, Ml)), t["\u0275did"](18, 16384, [
                    [2, 4]
                ], 0, m.PrimeTemplate, [t.TemplateRef], {
                    name: [0, "name"]
                }, null), (l()(), t["\u0275and"](0, null, null, 1, null, Dl)), t["\u0275did"](20, 16384, [
                    [2, 4]
                ], 0, m.PrimeTemplate, [t.TemplateRef], {
                    name: [0, "name"]
                }, null), (l()(), t["\u0275and"](0, null, null, 1, null, Gl)), t["\u0275did"](22, 16384, [
                    [2, 4]
                ], 0, m.PrimeTemplate, [t.TemplateRef], {
                    name: [0, "name"]
                }, null), (l()(), t["\u0275and"](0, null, null, 1, null, $l)), t["\u0275did"](24, 16384, [
                    [2, 4]
                ], 0, m.PrimeTemplate, [t.TemplateRef], {
                    name: [0, "name"]
                }, null)], (function(l, n) {
                    var e = n.component;
                    l(n, 11, 0, "Kembali");
                    var t = l(n, 16, 0, 10, 20, 30);
                    l(n, 14, 1, [!0, 10, t, !0, e.cols, !0, !0, e.loading, !0, e.dataLists, e.cols, e.totalRowCount]);
                    l(n, 18, 0, "caption");
                    l(n, 20, 0, "header");
                    l(n, 22, 0, "body");
                    l(n, 24, 0, "emptymessage")
                }), (function(l, n) {
                    l(n, 9, 0, n.component.title)
                }))
            }
            var Hl = t["\u0275ccf"]("app-to-do-lists", Rl, (function(l) {
                    return t["\u0275vid"](0, [(l()(), t["\u0275eld"](0, 0, null, null, 1, "app-to-do-lists", [], null, null, null, zl, Pl)), t["\u0275did"](1, 114688, null, 0, Rl, [S.Router, S.ActivatedRoute, i.Location, L], null, null)], (function(l, n) {
                        l(n, 1, 0)
                    }), null)
                }), {}, {}, []),
                ql = e("20Yz"),
                Jl = e("ZC0Q"),
                Zl = {
                    pageTitle: "To Do Lists SAKTI"
                },
                Yl = function() {},
                Ql = e("Fzqc"),
                Xl = e("dWZg"),
                ln = e("qAlS"),
                nn = e("mU/a"),
                en = e("iaQo"),
                tn = e("Lmjn"),
                an = e("EjV3"),
                un = e("3GNW"),
                on = e("G5kV"),
                rn = e("KB/w"),
                sn = e("sy7D"),
                dn = e("WwML"),
                pn = e("IL0X"),
                cn = e("pmWI"),
                fn = e("4WZM"),
                gn = e("Znf8"),
                mn = e("Sn08"),
                hn = e("ol0q"),
                vn = e("OPzY"),
                bn = e("mz28"),
                In = e("T+K8"),
                kn = e("oz/p"),
                Sn = e("LIyE"),
                Tn = e("No4M"),
                An = e("2bbZ"),
                Rn = e("GS5F"),
                yn = e("VYqR"),
                Pn = e("g4HV"),
                xn = e("pODc"),
                Mn = e("Itiq"),
                En = e("h5lK"),
                Nn = e("NqMA"),
                Cn = e("Qe1B"),
                wn = e("iuMe"),
                Dn = e("nSSq");
            e.d(n, "DashboardModuleNgFactory", (function() {
                return _n
            }));
            var _n = t["\u0275cmf"](o, [], (function(l) {
                return t["\u0275mod"]([t["\u0275mpd"](512, t.ComponentFactoryResolver, t["\u0275CodegenComponentFactoryResolver"], [
                    [8, [r.a, bl, Hl, ql.a]],
                    [3, t.ComponentFactoryResolver], t.NgModuleRef
                ]), t["\u0275mpd"](4608, i.NgLocalization, i.NgLocaleLocalization, [t.LOCALE_ID, [2, i["\u0275angular_packages_common_common_a"]]]), t["\u0275mpd"](4608, v["\u0275angular_packages_forms_forms_j"], v["\u0275angular_packages_forms_forms_j"], []), t["\u0275mpd"](4608, v.FormBuilder, v.FormBuilder, []), t["\u0275mpd"](4608, Jl.a, Jl.a, []), t["\u0275mpd"](1073742336, i.CommonModule, i.CommonModule, []), t["\u0275mpd"](1073742336, S.RouterModule, S.RouterModule, [
                    [2, S["\u0275angular_packages_router_router_a"]],
                    [2, S.Router]
                ]), t["\u0275mpd"](1073742336, Yl, Yl, []), t["\u0275mpd"](1073742336, p.ButtonModule, p.ButtonModule, []), t["\u0275mpd"](1073742336, m.SharedModule, m.SharedModule, []), t["\u0275mpd"](1073742336, Ql.a, Ql.a, []), t["\u0275mpd"](1073742336, Xl.b, Xl.b, []), t["\u0275mpd"](1073742336, ln.ScrollingModule, ln.ScrollingModule, []), t["\u0275mpd"](1073742336, b.DropdownModule, b.DropdownModule, []), t["\u0275mpd"](1073742336, v["\u0275angular_packages_forms_forms_bc"], v["\u0275angular_packages_forms_forms_bc"], []), t["\u0275mpd"](1073742336, v.FormsModule, v.FormsModule, []), t["\u0275mpd"](1073742336, nn.PaginatorModule, nn.PaginatorModule, []), t["\u0275mpd"](1073742336, kl.TableModule, kl.TableModule, []), t["\u0275mpd"](1073742336, Il.InputTextModule, Il.InputTextModule, []), t["\u0275mpd"](1073742336, en.MenuModule, en.MenuModule, []), t["\u0275mpd"](1073742336, tn.PanelMenuModule, tn.PanelMenuModule, []), t["\u0275mpd"](1073742336, an.ProgressSpinnerModule, an.ProgressSpinnerModule, []), t["\u0275mpd"](1073742336, un.ConfirmDialogModule, un.ConfirmDialogModule, []), t["\u0275mpd"](1073742336, on.ToastModule, on.ToastModule, []), t["\u0275mpd"](1073742336, rn.CalendarModule, rn.CalendarModule, []), t["\u0275mpd"](1073742336, sn.RadioButtonModule, sn.RadioButtonModule, []), t["\u0275mpd"](1073742336, d.DialogModule, d.DialogModule, []), t["\u0275mpd"](1073742336, dn.MessagesModule, dn.MessagesModule, []), t["\u0275mpd"](1073742336, pn.MessageModule, pn.MessageModule, []), t["\u0275mpd"](1073742336, cn.FieldsetModule, cn.FieldsetModule, []), t["\u0275mpd"](1073742336, Tl.PanelModule, Tl.PanelModule, []), t["\u0275mpd"](1073742336, fn.CardModule, fn.CardModule, []), t["\u0275mpd"](1073742336, gn.BlockUIModule, gn.BlockUIModule, []), t["\u0275mpd"](1073742336, mn.ToolbarModule, mn.ToolbarModule, []), t["\u0275mpd"](1073742336, hn.TreeTableModule, hn.TreeTableModule, []), t["\u0275mpd"](1073742336, vn.ContextMenuModule, vn.ContextMenuModule, []), t["\u0275mpd"](1073742336, bn.ScrollPanelModule, bn.ScrollPanelModule, []), t["\u0275mpd"](1073742336, In.CheckboxModule, In.CheckboxModule, []), t["\u0275mpd"](1073742336, kn.InputMaskModule, kn.InputMaskModule, []), t["\u0275mpd"](1073742336, Sn.KeyFilterModule, Sn.KeyFilterModule, []), t["\u0275mpd"](1073742336, Tn.MultiSelectModule, Tn.MultiSelectModule, []), t["\u0275mpd"](1073742336, An.DynamicDialogModule, An.DynamicDialogModule, []), t["\u0275mpd"](1073742336, Rn.ProgressBarModule, Rn.ProgressBarModule, []), t["\u0275mpd"](1073742336, yn.FileUploadModule, yn.FileUploadModule, []), t["\u0275mpd"](1073742336, Pn.TooltipModule, Pn.TooltipModule, []), t["\u0275mpd"](1073742336, xn.TabViewModule, xn.TabViewModule, []), t["\u0275mpd"](1073742336, Mn.AccordionModule, Mn.AccordionModule, []), t["\u0275mpd"](1073742336, En.AutoCompleteModule, En.AutoCompleteModule, []), t["\u0275mpd"](1073742336, Nn.PasswordModule, Nn.PasswordModule, []), t["\u0275mpd"](1073742336, Cn.SplitButtonModule, Cn.SplitButtonModule, []), t["\u0275mpd"](1073742336, wn.a, wn.a, []), t["\u0275mpd"](1073742336, v.ReactiveFormsModule, v.ReactiveFormsModule, []), t["\u0275mpd"](1073742336, Dn.a, Dn.a, []), t["\u0275mpd"](1073742336, f.DataViewModule, f.DataViewModule, []), t["\u0275mpd"](1073742336, o, o, []), t["\u0275mpd"](256, t.LOCALE_ID, "id-ID", []), t["\u0275mpd"](1024, S.ROUTES, (function() {
                    return [
                        [{
                            path: "",
                            component: K,
                            children: [{
                                path: "ToDoLists",
                                component: Rl,
                                data: Zl
                            }]
                        }]
                    ]
                }), [])])
            }))
        },
        AdKe: function(l, n, e) {
            "use strict";
            e.d(n, "a", (function() {
                return c
            }));
            var t = e("mrSG"),
                i = e("AytR"),
                a = e("LecQ"),
                u = e("sK1a"),
                o = e("HePS"),
                r = e("05UE"),
                s = e("CcnG"),
                d = e("t/Na"),
                p = i.a.PROD_API_URL_AUTH + "/adm/pejabatsor",
                c = function(l) {
                    function n(n, e, t) {
                        var i = l.call(this, n, e) || this;
                        return i.httpClient = e, i.loginWrapperService = t, i.ADM_DIGITAL_SIGNATURE_API_URL = i.DIGITAL_SIGNATURE_ADM + "/bsre", i
                    }
                    return t.d(n, l), n.prototype.getSorPejabat = function(l) {
                        var n = {
                            object: l
                        };
                        return this.httpClient.post(p + "/getSorPejabat", n)
                    }, n.prototype.findListCandidatePejabatSor = function() {
                        return this.httpClient.post(p + "/findListCandidatePejabatSor", null)
                    }, n.prototype.savePejabatSor = function(l) {
                        var n = {
                            object: l
                        };
                        return this.httpClient.post(p + "/savePejabatSor", n)
                    }, n.prototype.findListPejabatSorPaginated = function(l, n, e) {
                        var t = {
                            object: l,
                            exatchMatch: n,
                            pagingInfo: e
                        };
                        return this.httpClient.post(p + "/findListPejabatSorPaginated", t)
                    }, n.prototype.getPeriodeSorAktif = function() {
                        return this.httpClient.post(p + "/getPeriodeSorAktif", null)
                    }, n.prototype.findAllToSignByKpa = function() {
                        return this.httpClient.post(p + "/findAllToSignByKpa", null)
                    }, n.prototype.deletePejabatSor = function(l) {
                        var n = {
                            object: l
                        };
                        return this.httpClient.post(p + "/deletePejabatSor", n)
                    }, n.prototype.downloadSor = function(l) {
                        var n = {
                            object: l
                        };
                        return this.httpClient.post(p + "/downloadSor", n)
                    }, n.prototype.signingSor = function(l, n, e, t, i, a) {
                        var u = {
                            idSor: l,
                            kodeSatker: n,
                            tahun: e,
                            nik: t,
                            passphrase: i,
                            path: a
                        };
                        return this.httpClient.post(p + "/signingSor", u)
                    }, n.prototype.signingSorStep1 = function(l, n, e, t, i, a, u) {
                        var o = {
                            idSor: l,
                            kodeSatker: n,
                            tahun: e,
                            nik: t,
                            passphrase: i,
                            path: a,
                            kodeUnit: u
                        };
                        return this.httpClient.post(this.ADM_DIGITAL_SIGNATURE_API_URL + "/sign-pkipa-tahap1-new", o)
                    }, n.prototype.signingSorStep2 = function(l, n, e, t, i, a, u) {
                        var o = {
                            idSor: l,
                            kodeSatker: n,
                            tahun: e,
                            nik: t,
                            passphrase: i,
                            path: a,
                            kodeUnit: u
                        };
                        return this.httpClient.post(this.ADM_DIGITAL_SIGNATURE_API_URL + "/sign-pkipa-tahap2-new", o)
                    }, n.prototype.previewSor = function(l, n, e) {
                        var t = {
                            kodeSatker: l,
                            tahun: n,
                            nik: "",
                            passphrase: "",
                            path: e
                        };
                        return this.httpClient.post(this.ADM_DIGITAL_SIGNATURE_API_URL + "/preview-pkipa", t)
                    }, n.prototype.verifySor = function(l, n) {
                        var e = {
                            fileBase64: l,
                            fileName: n
                        };
                        return this.httpClient.post(this.ADM_DIGITAL_SIGNATURE_API_URL + "/verify-pkipa", e)
                    }, n.prototype.getListJabatanTerblokir = function() {
                        var l = {
                            object: this.loginWrapperService.loginWrapper.tahunAnggaranId
                        };
                        return this.httpClient.post(p + "/getListJabatanTerblokir", l)
                    }, n.prototype.findListPejabatSorByKpa = function(l) {
                        var n = {
                            object: l
                        };
                        return this.httpClient.post(p + "/findListPejabatSorByKpa", n)
                    }, n.prototype.checkTransaksiTerblokir = function(l) {
                        return t.b(this, void 0, void 0, (function() {
                            var n, e, i, a, u, o;
                            return t.e(this, (function(t) {
                                switch (t.label) {
                                    case 0:
                                        return n = !1, [4, this.getListJabatanTerblokir().toPromise()];
                                    case 1:
                                        if (e = t.sent(), i = [], e.status && (i = e.object).length > 0)
                                            for (a = 0, u = i; a < u.length; a++)(o = u[a]).skJabatanId === l && o.id.includes(this.loginWrapperService.loginWrapper.nip) && (n = !0);
                                        return console.log("isTerblokir=================>", n), [2, n]
                                }
                            }))
                        }))
                    }, n.prototype.kirimNotifPkipa = function(l) {
                        var n = {
                            object: l,
                            exatchMatch: !0,
                            pagingInfo: new a.a
                        };
                        return this.httpClient.post(p + "/kirimNotifPkipa", n)
                    }, n.ngInjectableDef = s.defineInjectable({
                        factory: function() {
                            return new n(s.inject(o.a), s.inject(d.HttpClient), s.inject(u.a))
                        },
                        token: n,
                        providedIn: "root"
                    }), n
                }(r.a)
        }
    }
]);