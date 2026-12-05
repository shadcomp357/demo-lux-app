import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'aiux-acl|my-demo-app-itil-user-incident-page|read|allow_if|itil': {
                        table: 'sys_security_acl'
                        id: '99b520cc3c13490f9c58f49ef8585288'
                    }
                    'aiux-color-swatch|my-demo-app': {
                        table: 'sys_aix_color_swatch'
                        id: '340bb1eee4fa7109cee5416490a66c2d'
                    }
                    'aiux-experience-page-rel|my-app-knowledge-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: '1eda29f3ea46290dbb4870acbfdac52e'
                    }
                    'aiux-experience-page-rel|my-app-knowledge-record-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: 'aecca9aecb5a7afa71d113ba48781bd0'
                    }
                    'aiux-experience-page-rel|my-demo-app-itil-user-incident-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: '28867a41851da738efdde8adfecedd33'
                    }
                    'aiux-experience-page-rel|x-2263447-my-demo-home-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: 'e1c640b91e48c4716e6689b440588134'
                    }
                    'aiux-experience-page-rel|x-2263447-my-demo-incidents-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: 'f3b3bd02979d8fb6fffce7f14138501e'
                    }
                    'aiux-experience-prop|appHeadCss': {
                        table: 'sys_aix_experience_properties'
                        id: 'b1a0c176c17be269b6259f2c9192d0a3'
                    }
                    'aiux-experience-prop|appPlatform': {
                        table: 'sys_aix_experience_properties'
                        id: 'e5c35b00162537eca0227f8eaf2adad9'
                    }
                    'aiux-experience-prop|appTailwindCss': {
                        table: 'sys_aix_experience_properties'
                        id: '848d2b4dccaf11a4ca07c41a9b5f3fa1'
                    }
                    'aiux-experience|my-demo-app': {
                        table: 'sys_aix_experience'
                        id: '775324d272c9e2a684d725740ffb774f'
                    }
                    'aiux-layout-widget|lifecycle': {
                        table: 'sys_aix_widget'
                        id: 'ece7a4db67380054bfd6bb1297faae11'
                    }
                    'aiux-page-widget|my-app-knowledge-page': {
                        table: 'sys_aix_widget'
                        id: '3efe0b6593c2137062c4a1830eaf19ea'
                    }
                    'aiux-page-widget|my-app-knowledge-record-page': {
                        table: 'sys_aix_widget'
                        id: '2389561da3c9cf418f1a8afe6c97bc16'
                    }
                    'aiux-page-widget|my-demo-app-itil-user-incident-page': {
                        table: 'sys_aix_widget'
                        id: '6eb4d6d9c1fd0d98e04d45b262bc06dd'
                    }
                    'aiux-page-widget|x-2263447-my-demo-home-page': {
                        table: 'sys_aix_widget'
                        id: '13a1f44efe84a37e1b0d5c1af3688bc6'
                    }
                    'aiux-page-widget|x-2263447-my-demo-incidents-page': {
                        table: 'sys_aix_widget'
                        id: '54c7bfc49f225b1f02911673572501aa'
                    }
                    'aiux-page|my-app-knowledge-page': {
                        table: 'sys_aix_page'
                        id: '507c1fc9a3f4d06e6e49189a7c135720'
                    }
                    'aiux-page|my-app-knowledge-record-page': {
                        table: 'sys_aix_page'
                        id: '30ac75454bd87a81387f0e658d84e347'
                    }
                    'aiux-page|my-demo-app-itil-user-incident-page': {
                        table: 'sys_aix_page'
                        id: 'd3effbb8a9849fb14b928192cb3c826c'
                    }
                    'aiux-page|x-2263447-my-demo-home-page': {
                        table: 'sys_aix_page'
                        id: '407d114fe8acbdcf67381763cefd15ae'
                    }
                    'aiux-page|x-2263447-my-demo-incidents-page': {
                        table: 'sys_aix_page'
                        id: '7850c5970d484718a2c60a251d2e06c1'
                    }
                    'aiux-project|x_2263447_my_demo_my_demo_app': {
                        table: 'sys_aix_project'
                        id: '82d9d41bf8668080321da41a1a76eda0'
                    }
                    'aiux-theme|my-demo-app': {
                        table: 'sys_aix_theme'
                        id: '48826afc356248ce082aae367ab314a1'
                    }
                    'aiux-widget|aiux-hello-world': {
                        table: 'sys_aix_widget'
                        id: 'ed04a2c34b8e2194f64d3f3fc2628e6a'
                    }
                    'aiux-widget|aiux-studio-preview': {
                        table: 'sys_aix_widget'
                        id: '2e47ed5965d3f67032bdf0a633d9ea1f'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '9671c19cf5e54cb18132d31f2387a6e0'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '079fa8bb67914be49b591cc5bc59a94a'
                    }
                    'sys-analytics-app|my-demo-app': {
                        table: 'sys_analytics_app'
                        id: 'baad075676c058169cfd51dbf9caa2fc'
                    }
                }
                composite: [
                    {
                        table: 'sys_security_acl_role'
                        id: '0b972eb3fb004410a631f95f6eff92f9'
                        key: {
                            sys_security_acl: '99b520cc3c13490f9c58f49ef8585288'
                            sys_user_role: {
                                id: 'd4894c4547ba46028864b076d6507a65'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'af8d2b61745d48fea1485a37f78c1bd6'
                        key: {
                            application_file: '82d9d41bf8668080321da41a1a76eda0'
                            source_artifact: 'fb40868fba924f86b621e5ab7d5daf24'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'fb40868fba924f86b621e5ab7d5daf24'
                        key: {
                            name: 'aiux-source 82d9d41bf8668080321da41a1a76eda0'
                        }
                    },
                ]
            }
        }
    }
}
